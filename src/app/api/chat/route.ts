import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { supabase } from '@/lib/supabase';
import { requireSellerApi } from '@/lib/auth';
import { startChatWithFallback } from '@/lib/gemini';
import { applyRateLimit } from '@/lib/rate-limit';
import { findBestMatchingProduct } from '@/lib/chat-product-match';
import type { ChatMessage } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const rateLimitCheck = applyRateLimit(req, {
      limit: 25,
      windowMs: 60 * 1000,
      prefix: 'chat',
    });
    if (rateLimitCheck.response) {
      return rateLimitCheck.response;
    }

    const auth = await requireSellerApi(req);
    if (auth.errorResponse) {
      return auth.errorResponse;
    }
    const user = auth.user;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured in .env.local' },
        { status: 500 }
      );
    }

    const { messages }: { messages: ChatMessage[] } = await req.json();
    
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Format pesan obrolan tidak valid' },
        { status: 400 }
      );
    }

    const prompt = messages[messages.length - 1].content;
    const userId = user.id;

    const { data: products } = await supabase
      .from('products')
      .select('name, stock, price, unit')
      .eq('umkm_id', userId);

    const { data: debts } = await supabase
      .from('debts')
      .select('customer_name, amount, status, due_date')
      .eq('umkm_id', userId)
      .eq('status', 'UNPAID');

    const contextData = `
INFORMASI TOKO / UMKM:
- Nama Toko: ${user.store_name || user.warung_name || 'Toko Anda'}
- Pemilik: ${user.owner_name || 'Helwiyah'}

DATA STOK BARANG SAAT INI:
${products && products.length > 0 ? products.map(p => `- ${p.name}: ${p.stock} ${p.unit} (Harga: Rp${p.price})`).join('\n') : 'Belum ada data barang.'}

DATA PIUTANG BELUM LUNAS (KASBON):
${debts && debts.length > 0 ? debts.map(d => `- ${d.customer_name} berutang Rp${d.amount} (Jatuh tempo: ${new Date(d.due_date).toLocaleDateString()})`).join('\n') : 'Tidak ada piutang yang belum lunas.'}

INSTRUKSI UNTUK AI:
Kamu adalah asisten pintar bernama Jarvis khusus untuk operasional Toko Wadira (Warung Madura & Jasa PPOB).
Selalu gunakan data "INFORMASI TOKO", "DATA STOK BARANG", dan "DATA PIUTANG" di atas untuk menjawab pertanyaan pengguna dengan akurat (Jangan mengarang data!).
Gunakan bahasa Indonesia yang santai, ramah, dan sehari-hari (seperti mengobrol di WhatsApp).
Jika ditanya tentang sisa stok atau tagihan pelanggan, langsung sebutkan detail dari data di atas.
`;

    const tools = [{
      functionDeclarations: [
        {
          name: "kurangi_stok",
          description: "Gunakan fungsi ini setiap kali ada barang keluar dari warung (baik terjual lunas maupun kasbon). Ini akan mengurangi stok di database secara otomatis dan mencatatnya ke Buku Besar (Transaksi).",
          parameters: {
            type: "OBJECT",
            properties: {
              nama_barang: { type: "STRING", description: "Nama barang yang terjual. Harus cocok dengan nama di INFORMASI TOKO." },
              jumlah_terjual: { type: "INTEGER", description: "Jumlah kuantitas barang yang terjual/keluar" },
              metode_pembayaran: { type: "STRING", description: "Isi dengan 'CASH' jika tunai lunas, atau 'CREDIT' jika kasbon/berutang." }
            },
            required: ["nama_barang", "jumlah_terjual", "metode_pembayaran"]
          }
        },
        {
          name: "catat_kasbon",
          description: "Gunakan fungsi ini BERSAMAAN dengan kurangi_stok jika ada pelanggan yang berutang/kasbon (misalnya '1 beras kasbon zaki'). Hitung jumlah_utang dari (jumlah_barang * harga_satuan) berdasarkan data produk.",
          parameters: {
            type: "OBJECT",
            properties: {
              nama_pelanggan: { type: "STRING", description: "Nama pelanggan yang mengutang." },
              jumlah_utang: { type: "INTEGER", description: "Total nilai utang dalam Rupiah (dihitung otomatis oleh AI dari jumlah barang x harga)." },
              nama_barang: { type: "STRING", description: "Nama barang yang diutang (opsional)." }
            },
            required: ["nama_pelanggan", "jumlah_utang"]
          }
        }
      ]
    }];

    const executeFunction = async (name: string, args: any) => {
      if (name === 'kurangi_stok') {
        const { nama_barang, jumlah_terjual, metode_pembayaran } = args;
        const qty = Math.floor(Number(jumlah_terjual));

        if (!nama_barang || !Number.isFinite(qty) || qty <= 0) {
          return {
            success: false,
            message: 'Nama barang dan jumlah terjual harus valid (minimal 1).',
          };
        }

        const { data: sellerProducts, error: fetchErr } = await supabase
          .from('products')
          .select('*')
          .eq('umkm_id', userId);

        if (fetchErr || !sellerProducts) {
          return {
            success: false,
            message: 'Gagal memuat daftar barang dari database.',
          };
        }

        const item = findBestMatchingProduct(sellerProducts, String(nama_barang));
        if (!item) {
          return { success: false, message: `Barang ${nama_barang} tidak ditemukan di database.` };
        }

        const currentStock = Number(item.stock) || 0;
        if (currentStock < qty) {
          return {
            success: false,
            message: `Stok ${item.name} tidak mencukupi (tersisa ${currentStock} ${item.unit || 'pcs'}, diminta ${qty}).`,
          };
        }

        const newStock = currentStock - qty;
        const { error: stockUpdateErr } = await supabase
          .from('products')
          .update({ stock: newStock })
          .eq('id', item.id)
          .eq('umkm_id', userId);

        if (stockUpdateErr) {
          return {
            success: false,
            message: `Gagal memperbarui stok ${item.name}: ${stockUpdateErr.message}`,
          };
        }

        const normalizedMethod =
          metode_pembayaran === 'CREDIT' ||
          metode_pembayaran === 'TRANSFER' ||
          metode_pembayaran === 'QRIS'
            ? metode_pembayaran
            : 'CASH';
        const paymentStatus = normalizedMethod === 'CREDIT' ? 'UNPAID' : 'PAID';
        const unitPrice = Number(item.price) || 0;
        const totalAmount = unitPrice * qty;
        const nowIso = new Date().toISOString();

        const { error: trxErr } = await supabase
          .from('transactions')
          .insert({
            umkm_id: userId,
            type: 'IN',
            category: 'PENJUALAN',
            payment_method: normalizedMethod,
            payment_status: paymentStatus,
            total_amount: totalAmount,
            items: [
              {
                productId: item.id,
                name: item.name,
                quantity: qty,
                price: unitPrice,
                costPrice: Number(item.cost_price) || 0,
                unit: item.unit || 'pcs',
                subtotal: totalAmount,
              },
            ],
            transaction_date: nowIso,
            created_at: nowIso,
          });

        if (trxErr) {
          return {
            success: false,
            message: `Stok ${item.name} diperbarui ke ${newStock}, tetapi gagal mencatat transaksi: ${trxErr.message}`,
          };
        }

        revalidatePath('/dashboard/penjual');
        revalidatePath('/dashboard/penjual/transaksi');
        revalidatePath('/dashboard/penjual/stok');
        revalidatePath('/dashboard/penjual/laporan');
        revalidatePath('/dashboard/penjual/piutang');

        return {
          success: true,
          message: `Stok ${item.name} berhasil dikurangi ${qty}. Transaksi penjualan (Rp${totalAmount.toLocaleString('id-ID')}) tercatat di Buku Besar sebagai ${normalizedMethod}. Sisa stok: ${newStock} ${item.unit || 'pcs'}`,
        };
      } else if (name === 'catat_kasbon') {
        const { nama_pelanggan, jumlah_utang, nama_barang } = args;
        const cleanCustomer = String(nama_pelanggan || '').trim();
        const debtAmount = Math.round(Number(jumlah_utang));

        if (!cleanCustomer || !Number.isFinite(debtAmount) || debtAmount <= 0) {
          return {
            success: false,
            message: 'Nama pelanggan dan nominal kasbon harus valid (lebih dari Rp 0).',
          };
        }

        // Asumsi jatuh tempo 7 hari dari sekarang
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 7);
        const nowIso = new Date().toISOString();

        const { error } = await supabase
          .from('debts')
          .insert({
            umkm_id: userId,
            customer_name: cleanCustomer,
            customer_phone: null,
            amount: debtAmount,
            paid_amount: 0,
            remaining_amount: debtAmount,
            type: 'BARANG',
            status: 'UNPAID',
            due_date: dueDate.toISOString().split('T')[0],
            notes: nama_barang
              ? `Kasbon via Copilot AI: ${String(nama_barang).trim()}`
              : 'Kasbon dicatat via Copilot AI',
            created_at: nowIso,
          });

        if (!error) {
          revalidatePath('/dashboard/penjual');
          revalidatePath('/dashboard/penjual/piutang');
          revalidatePath('/dashboard/penjual/laporan');

          return {
            success: true,
            message: `Berhasil mencatat kasbon baru:\n- Pelanggan: ${cleanCustomer}\n- Nominal: Rp${debtAmount.toLocaleString('id-ID')}\n- Keterangan: ${nama_barang || 'Utang warung'}`,
          };
        }
        return { success: false, message: `Gagal mencatat kasbon untuk ${cleanCustomer}.` };
      }
      return null;
    };
    
    // Format history percakapan untuk Gemini
    // Gemini mewajibkan turn pertama di history adalah role 'user'
    // serta tidak boleh ada dua role yang sama secara berurutan.
    const rawHistory = messages.slice(0, -1);
    const firstUserIdx = rawHistory.findIndex(m => m.role === 'user');
    const validHistoryMessages = firstUserIdx === -1 ? [] : rawHistory.slice(firstUserIdx);

    const history: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
    for (const msg of validHistoryMessages) {
      const role: 'user' | 'model' = msg.role === 'user' ? 'user' : 'model';
      if (history.length > 0 && history[history.length - 1].role === role) {
        history[history.length - 1].parts[0].text += '\n' + msg.content;
      } else {
        history.push({
          role,
          parts: [{ text: msg.content }]
        });
      }
    }

    // Start Chat dan Kirim Prompt dengan Fallback Otomatis
    const { text } = await startChatWithFallback(history, prompt, { 
      systemInstruction: contextData,
      tools,
      executeFunction
    });

    return new Response(JSON.stringify({ role: 'assistant', content: text }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('Error in Gemini API:', error);
    return new Response(JSON.stringify({ error: error?.message || 'Failed to communicate with AI' }), { status: 500 });
  }
}
