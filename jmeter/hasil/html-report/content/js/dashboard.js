/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7397058823529412, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "23_SEC GET /api/customer/transactions tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "31_SEC POST /api/payment/notification signature palsu -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "26_SEC POST /api/payment/checkout tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "15_SEC GET /api/auth/session (Anonim -> user:null)"], "isController": false}, {"data": [0.5, 500, 1500, "40_LOAD GET /api/health"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=indomie)"], "isController": false}, {"data": [1.0, 500, 1500, "05_GET Web App Manifest (/manifest.webmanifest)"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=minyak)"], "isController": false}, {"data": [1.0, 500, 1500, "25_SEC POST /api/orders tanpa auth -> 401"], "isController": false}, {"data": [0.5, 500, 1500, "11_GET Detail Produk API (/api/catalog/22222222-0030-4444-8888-000000000030)"], "isController": false}, {"data": [0.9666666666666667, 500, 1500, "42_LOAD GET /dashboard/pelanggan"], "isController": false}, {"data": [0.5, 500, 1500, "32_SEC GET /api/catalog ID fiktif -> 404"], "isController": false}, {"data": [1.0, 500, 1500, "18_SEC GET /api/transactions tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "28_SEC POST /api/ai/parse-transaction tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "16_SEC GET /api/products tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "24_SEC GET /api/customer/receipts (Anonim -> requireLogin:true)"], "isController": false}, {"data": [1.0, 500, 1500, "02_GET Halaman Login Google & PWA (/login)"], "isController": false}, {"data": [1.0, 500, 1500, "13_SEC GET /register ditutup ke /login"], "isController": false}, {"data": [0.95, 500, 1500, "03_GET Etalase Pelanggan (/dashboard/pelanggan)"], "isController": false}, {"data": [1.0, 500, 1500, "17_SEC GET /api/categories tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "30_SEC POST /api/customer/receipts/scan tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "21_SEC GET /api/reports/financial-summary tanpa auth -> 401"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=galon)"], "isController": false}, {"data": [0.45, 500, 1500, "08_GET API Health & Supabase DB (/api/health)"], "isController": false}, {"data": [1.0, 500, 1500, "07_GET Android Digital Asset Links (assetlinks.json)"], "isController": false}, {"data": [0.25, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=beras)"], "isController": false}, {"data": [1.0, 500, 1500, "04_GET Halaman Fallback Offline (/offline)"], "isController": false}, {"data": [1.0, 500, 1500, "22_SEC GET /api/customer/debts tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "12_GET Halaman Detail Produk (/dashboard/pelanggan/produk/22222222-0030-4444-8888-000000000030)"], "isController": false}, {"data": [1.0, 500, 1500, "27_SEC POST /api/chat tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "14_SEC GET /dashboard/penjual wajib redirect /login"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=telur)"], "isController": false}, {"data": [1.0, 500, 1500, "19_SEC GET /api/debts tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "01_GET Landing Page (/)"], "isController": false}, {"data": [1.0, 500, 1500, "06_GET Service Worker (/sw.js)"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=kopi)"], "isController": false}, {"data": [0.0, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=gula)"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=rokok)"], "isController": false}, {"data": [0.4, 500, 1500, "09_GET Katalog Publik (/api/catalog)"], "isController": false}, {"data": [1.0, 500, 1500, "20_SEC GET /api/inventory/forecast tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "29_SEC POST /api/customer/receipts tanpa auth -> 401"], "isController": false}, {"data": [0.4583333333333333, 500, 1500, "41_LOAD GET /api/catalog?stock_filter=all"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 340, 0, 0.0, 586.6617647058823, 36, 2043, 403.0, 1289.0000000000007, 1361.6, 1953.3599999999974, 8.52814287147587, 137.12401804862296, 2.2172534598550215], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["23_SEC GET /api/customer/transactions tanpa auth -> 401", 2, 0, 0.0, 300.5, 291, 310, 300.5, 310.0, 310.0, 310.0, 1.5349194167306217, 1.0642507674597084, 0.4017171910974674], "isController": false}, {"data": ["31_SEC POST /api/payment/notification signature palsu -> 401", 2, 0, 0.0, 293.0, 266, 320, 293.0, 320.0, 320.0, 320.0, 1.7064846416382253, 1.0415555674061434, 0.7465870307167236], "isController": false}, {"data": ["26_SEC POST /api/payment/checkout tanpa auth -> 401", 2, 0, 0.0, 365.5, 330, 401, 365.5, 401.0, 401.0, 401.0, 1.5455950540958268, 1.003731163060278, 0.4950734157650695], "isController": false}, {"data": ["15_SEC GET /api/auth/session (Anonim -> user:null)", 2, 0, 0.0, 276.5, 276, 277, 276.5, 277.0, 277.0, 277.0, 1.556420233463035, 0.9043652723735409, 0.39366488326848253], "isController": false}, {"data": ["40_LOAD GET /api/health", 60, 0, 0.0, 785.2166666666666, 511, 1454, 647.5, 1130.7, 1151.8, 1454.0, 5.342831700801425, 3.5688446126447015, 1.3200550979519146], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=indomie)", 2, 0, 0.0, 868.5, 818, 919, 868.5, 919.0, 919.0, 919.0, 0.2985965959988056, 0.8065607270827112, 0.08485508733950432], "isController": false}, {"data": ["05_GET Web App Manifest (/manifest.webmanifest)", 10, 0, 0.0, 57.400000000000006, 36, 124, 48.5, 118.90000000000002, 124.0, 124.0, 1.970831690973591, 4.571020767638943, 0.5061804050059125], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=minyak)", 1, 0, 0.0, 1313.0, 1313, 1313, 1313.0, 1313.0, 1313.0, 1313.0, 0.7616146230007617, 2.636644373571973, 0.21569164127951257], "isController": false}, {"data": ["25_SEC POST /api/orders tanpa auth -> 401", 2, 0, 0.0, 297.0, 279, 315, 297.0, 315.0, 315.0, 315.0, 1.563721657544957, 0.9788531078967945, 0.4856088741204066], "isController": false}, {"data": ["11_GET Detail Produk API (/api/catalog/22222222-0030-4444-8888-000000000030)", 10, 0, 0.0, 856.3999999999999, 545, 1070, 986.5, 1067.7, 1070.0, 1070.0, 1.075268817204301, 1.0143649193548385, 0.3055695564516129], "isController": false}, {"data": ["42_LOAD GET /dashboard/pelanggan", 60, 0, 0.0, 354.0666666666666, 294, 779, 324.0, 404.5, 601.8999999999999, 779.0, 6.515365403409708, 222.99219852861333, 1.6670173200130307], "isController": false}, {"data": ["32_SEC GET /api/catalog ID fiktif -> 404", 2, 0, 0.0, 1088.0, 1088, 1088, 1088.0, 1088.0, 1088.0, 1088.0, 1.0309278350515465, 0.6121134020618557, 0.2839078608247423], "isController": false}, {"data": ["18_SEC GET /api/transactions tanpa auth -> 401", 2, 0, 0.0, 299.0, 282, 316, 299.0, 316.0, 316.0, 316.0, 1.4684287812041115, 0.916333975770925, 0.37140923274596177], "isController": false}, {"data": ["28_SEC POST /api/ai/parse-transaction tanpa auth -> 401", 2, 0, 0.0, 298.0, 287, 309, 298.0, 309.0, 309.0, 309.0, 1.5515903801396431, 1.0015637121799845, 0.5060851435221102], "isController": false}, {"data": ["16_SEC GET /api/products tanpa auth -> 401", 2, 0, 0.0, 284.5, 284, 285, 284.5, 285.0, 285.0, 285.0, 1.549186676994578, 0.9606772850503487, 0.38578379163439197], "isController": false}, {"data": ["24_SEC GET /api/customer/receipts (Anonim -> requireLogin:true)", 2, 0, 0.0, 304.5, 298, 311, 304.5, 311.0, 311.0, 311.0, 1.5255530129672006, 0.9266542715484364, 0.3933066361556064], "isController": false}, {"data": ["02_GET Halaman Login Google & PWA (/login)", 10, 0, 0.0, 86.7, 54, 200, 70.0, 190.70000000000005, 200.0, 200.0, 1.9428793471925392, 22.5518202350884, 0.4705410918981931], "isController": false}, {"data": ["13_SEC GET /register ditutup ke /login", 2, 0, 0.0, 143.0, 137, 149, 143.0, 149.0, 149.0, 149.0, 1.7406440382941688, 16.84719049173194, 0.42666177110530895], "isController": false}, {"data": ["03_GET Etalase Pelanggan (/dashboard/pelanggan)", 10, 0, 0.0, 346.59999999999997, 300, 508, 322.0, 493.70000000000005, 508.0, 508.0, 1.857700167193015, 63.58087671837266, 0.47531000371540033], "isController": false}, {"data": ["17_SEC GET /api/categories tanpa auth -> 401", 2, 0, 0.0, 317.0, 280, 354, 317.0, 354.0, 354.0, 354.0, 1.4705882352941175, 0.9148092830882353, 0.3690831801470588], "isController": false}, {"data": ["30_SEC POST /api/customer/receipts/scan tanpa auth -> 401", 2, 0, 0.0, 320.5, 260, 381, 320.5, 381.0, 381.0, 381.0, 1.5552099533437014, 1.0114939735614308, 0.4905593895800933], "isController": false}, {"data": ["21_SEC GET /api/reports/financial-summary tanpa auth -> 401", 2, 0, 0.0, 287.0, 287, 287, 287.0, 287.0, 287.0, 287.0, 1.4760147601476015, 1.0017873616236161, 0.39206642066420666], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=galon)", 1, 0, 0.0, 1375.0, 1375, 1375, 1375.0, 1375.0, 1375.0, 1375.0, 0.7272727272727272, 2.2329545454545454, 0.20525568181818182], "isController": false}, {"data": ["08_GET API Health & Supabase DB (/api/health)", 10, 0, 0.0, 928.2, 545, 1557, 1030.0, 1516.3000000000002, 1557.0, 1557.0, 1.789228842368939, 1.1953236826802647, 0.442065329218107], "isController": false}, {"data": ["07_GET Android Digital Asset Links (assetlinks.json)", 10, 0, 0.0, 50.9, 37, 79, 47.5, 77.10000000000001, 79.0, 79.0, 1.9642506383814573, 2.0870163032802984, 0.5179176487919859], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=beras)", 2, 0, 0.0, 1319.0, 839, 1799, 1319.0, 1799.0, 1799.0, 1799.0, 0.22050716648291072, 0.5155216372657111, 0.062232979603087095], "isController": false}, {"data": ["04_GET Halaman Fallback Offline (/offline)", 10, 0, 0.0, 60.8, 40, 169, 45.5, 158.50000000000006, 169.0, 169.0, 1.9758940920766646, 27.284318810511756, 0.4823960185734045], "isController": false}, {"data": ["22_SEC GET /api/customer/debts tanpa auth -> 401", 2, 0, 0.0, 309.0, 271, 347, 309.0, 347.0, 347.0, 347.0, 1.4936519790888725, 1.0210511575802839, 0.38070621732636295], "isController": false}, {"data": ["12_GET Halaman Detail Produk (/dashboard/pelanggan/produk/22222222-0030-4444-8888-000000000030)", 10, 0, 0.0, 327.29999999999995, 302, 407, 311.5, 402.40000000000003, 407.0, 407.0, 1.1119759813188035, 23.607771322139442, 0.33228969754253307], "isController": false}, {"data": ["27_SEC POST /api/chat tanpa auth -> 401", 2, 0, 0.0, 329.0, 285, 373, 329.0, 373.0, 373.0, 373.0, 1.5810276679841897, 0.9958621541501977, 0.4925271739130435], "isController": false}, {"data": ["14_SEC GET /dashboard/penjual wajib redirect /login", 2, 0, 0.0, 64.5, 63, 66, 64.5, 66.0, 66.0, 66.0, 1.86046511627907, 1.1627906976744187, 0.47238372093023256], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=telur)", 1, 0, 0.0, 812.0, 812, 812, 812.0, 812.0, 812.0, 812.0, 1.2315270935960592, 2.8791756465517238, 0.3475696582512315], "isController": false}, {"data": ["19_SEC GET /api/debts tanpa auth -> 401", 2, 0, 0.0, 281.0, 280, 282, 281.0, 282.0, 282.0, 282.0, 1.5082956259426847, 0.9309012066365007, 0.37118212669683254], "isController": false}, {"data": ["01_GET Landing Page (/)", 10, 0, 0.0, 147.1, 62, 355, 125.5, 339.6, 355.0, 355.0, 1.8365472910927456, 82.60696453168043, 0.4358212809917355], "isController": false}, {"data": ["06_GET Service Worker (/sw.js)", 10, 0, 0.0, 52.1, 37, 70, 54.0, 69.5, 70.0, 70.0, 1.9704433497536944, 5.969057881773399, 0.47721674876847286], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=kopi)", 1, 0, 0.0, 1354.0, 1354, 1354, 1354.0, 1354.0, 1354.0, 1354.0, 0.7385524372230429, 1.9913508585672082, 0.20771787296898078], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=gula)", 1, 0, 0.0, 1785.0, 1785, 1785, 1785.0, 1785.0, 1785.0, 1785.0, 0.5602240896358543, 1.7058385854341738, 0.15756302521008403], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=rokok)", 1, 0, 0.0, 1330.0, 1330, 1330, 1330.0, 1330.0, 1330.0, 1330.0, 0.7518796992481204, 1.7578125, 0.21220042293233082], "isController": false}, {"data": ["09_GET Katalog Publik (/api/catalog)", 10, 0, 0.0, 1249.1999999999998, 849, 1996, 1252.0, 1954.6000000000001, 1996.0, 1996.0, 1.2017786323759163, 33.71904481132076, 0.29809743420261986], "isController": false}, {"data": ["20_SEC GET /api/inventory/forecast tanpa auth -> 401", 2, 0, 0.0, 295.5, 284, 307, 295.5, 307.0, 307.0, 307.0, 1.4792899408284024, 0.9317793084319526, 0.3828240569526627], "isController": false}, {"data": ["29_SEC POST /api/customer/receipts tanpa auth -> 401", 2, 0, 0.0, 295.0, 283, 307, 295.0, 307.0, 307.0, 307.0, 1.5278838808250572, 1.0026737967914439, 0.474479564553094], "isController": false}, {"data": ["41_LOAD GET /api/catalog?stock_filter=all", 60, 0, 0.0, 1070.683333333333, 770, 2043, 846.0, 1420.1999999999998, 1886.1999999999996, 2043.0, 5.561735261401558, 156.04903886262514, 1.471904546718576], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 340, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
