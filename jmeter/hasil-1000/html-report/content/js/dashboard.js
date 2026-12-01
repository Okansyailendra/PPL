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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.6755, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "23_SEC GET /api/customer/transactions tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "31_SEC POST /api/payment/notification signature palsu -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "26_SEC POST /api/payment/checkout tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "15_SEC GET /api/auth/session (Anonim -> user:null)"], "isController": false}, {"data": [0.49583333333333335, 500, 1500, "40_LOAD GET /api/health"], "isController": false}, {"data": [0.16666666666666666, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=indomie)"], "isController": false}, {"data": [1.0, 500, 1500, "05_GET Web App Manifest (/manifest.webmanifest)"], "isController": false}, {"data": [0.3333333333333333, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=minyak)"], "isController": false}, {"data": [1.0, 500, 1500, "25_SEC POST /api/orders tanpa auth -> 401"], "isController": false}, {"data": [0.5, 500, 1500, "11_GET Detail Produk API (/api/catalog/22222222-0030-4444-8888-000000000030)"], "isController": false}, {"data": [0.9291666666666667, 500, 1500, "42_LOAD GET /dashboard/pelanggan"], "isController": false}, {"data": [0.5, 500, 1500, "32_SEC GET /api/catalog ID fiktif -> 404"], "isController": false}, {"data": [0.75, 500, 1500, "18_SEC GET /api/transactions tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "28_SEC POST /api/ai/parse-transaction tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "16_SEC GET /api/products tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "24_SEC GET /api/customer/receipts (Anonim -> requireLogin:true)"], "isController": false}, {"data": [0.975, 500, 1500, "02_GET Halaman Login Google & PWA (/login)"], "isController": false}, {"data": [0.75, 500, 1500, "13_SEC GET /register ditutup ke /login"], "isController": false}, {"data": [0.95, 500, 1500, "03_GET Etalase Pelanggan (/dashboard/pelanggan)"], "isController": false}, {"data": [1.0, 500, 1500, "17_SEC GET /api/categories tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "30_SEC POST /api/customer/receipts/scan tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "21_SEC GET /api/reports/financial-summary tanpa auth -> 401"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=galon)"], "isController": false}, {"data": [0.475, 500, 1500, "08_GET API Health & Supabase DB (/api/health)"], "isController": false}, {"data": [1.0, 500, 1500, "07_GET Android Digital Asset Links (assetlinks.json)"], "isController": false}, {"data": [0.3333333333333333, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=beras)"], "isController": false}, {"data": [1.0, 500, 1500, "04_GET Halaman Fallback Offline (/offline)"], "isController": false}, {"data": [1.0, 500, 1500, "22_SEC GET /api/customer/debts tanpa auth -> 401"], "isController": false}, {"data": [0.95, 500, 1500, "12_GET Halaman Detail Produk (/dashboard/pelanggan/produk/22222222-0030-4444-8888-000000000030)"], "isController": false}, {"data": [1.0, 500, 1500, "27_SEC POST /api/chat tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "14_SEC GET /dashboard/penjual wajib redirect /login"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=telur)"], "isController": false}, {"data": [1.0, 500, 1500, "19_SEC GET /api/debts tanpa auth -> 401"], "isController": false}, {"data": [0.925, 500, 1500, "01_GET Landing Page (/)"], "isController": false}, {"data": [0.975, 500, 1500, "06_GET Service Worker (/sw.js)"], "isController": false}, {"data": [0.25, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=kopi)"], "isController": false}, {"data": [0.5, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=gula)"], "isController": false}, {"data": [0.25, 500, 1500, "10_GET Cari Produk Etalase (/api/catalog?search=rokok)"], "isController": false}, {"data": [0.2, 500, 1500, "09_GET Katalog Publik (/api/catalog)"], "isController": false}, {"data": [1.0, 500, 1500, "20_SEC GET /api/inventory/forecast tanpa auth -> 401"], "isController": false}, {"data": [1.0, 500, 1500, "29_SEC POST /api/customer/receipts tanpa auth -> 401"], "isController": false}, {"data": [0.45625, 500, 1500, "41_LOAD GET /api/catalog?stock_filter=all"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1000, 0, 0.0, 670.5669999999994, 36, 2363, 555.5, 1327.9, 1445.9499999999998, 1946.6900000000003, 14.463198391692337, 266.7864626270953, 3.7255447654069216], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["23_SEC GET /api/customer/transactions tanpa auth -> 401", 2, 0, 0.0, 296.0, 294, 298, 296.0, 298.0, 298.0, 298.0, 3.361344537815126, 2.33061974789916, 0.8797268907563026], "isController": false}, {"data": ["31_SEC POST /api/payment/notification signature palsu -> 401", 2, 0, 0.0, 365.0, 348, 382, 365.0, 382.0, 382.0, 382.0, 2.7137042062415193, 1.6563136024423337, 1.187245590230665], "isController": false}, {"data": ["26_SEC POST /api/payment/checkout tanpa auth -> 401", 2, 0, 0.0, 347.0, 311, 383, 347.0, 383.0, 383.0, 383.0, 2.8368794326241136, 1.8423093971631206, 0.9086879432624114], "isController": false}, {"data": ["15_SEC GET /api/auth/session (Anonim -> user:null)", 2, 0, 0.0, 287.5, 281, 294, 287.5, 294.0, 294.0, 294.0, 2.2271714922048997, 1.2941084354120267, 0.5633177895322939], "isController": false}, {"data": ["40_LOAD GET /api/health", 240, 0, 0.0, 721.5375000000003, 507, 1749, 577.0, 1112.5, 1229.9, 1512.1600000000008, 8.863938543359431, 5.920833948884621, 2.1900160658886096], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=indomie)", 3, 0, 0.0, 1689.0, 1445, 1847, 1775.0, 1847.0, 1847.0, 1847.0, 0.2289901534234028, 0.6185417620792305, 0.06507435024043966], "isController": false}, {"data": ["05_GET Web App Manifest (/manifest.webmanifest)", 20, 0, 0.0, 102.2, 36, 489, 58.0, 406.2000000000007, 486.49999999999994, 489.0, 1.672100994900092, 3.8781639286012872, 0.4294556266198478], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=minyak)", 3, 0, 0.0, 1367.3333333333333, 857, 1801, 1444.0, 1801.0, 1801.0, 1801.0, 0.28169014084507044, 0.9751870598591549, 0.07977552816901408], "isController": false}, {"data": ["25_SEC POST /api/orders tanpa auth -> 401", 2, 0, 0.0, 386.0, 339, 433, 386.0, 433.0, 433.0, 433.0, 2.7247956403269753, 1.7056582084468666, 0.8461767711171663], "isController": false}, {"data": ["11_GET Detail Produk API (/api/catalog/22222222-0030-4444-8888-000000000030)", 20, 0, 0.0, 834.4000000000001, 513, 1108, 926.0, 1103.2, 1107.9, 1108.0, 1.437504492201538, 1.3560833393229355, 0.40850957737367927], "isController": false}, {"data": ["42_LOAD GET /dashboard/pelanggan", 240, 0, 0.0, 386.8166666666668, 287, 1091, 344.5, 543.3000000000001, 653.8999999999997, 902.1500000000007, 9.18800964741013, 314.46501378201447, 2.350838405880326], "isController": false}, {"data": ["32_SEC GET /api/catalog ID fiktif -> 404", 2, 0, 0.0, 636.0, 543, 729, 636.0, 729.0, 729.0, 729.0, 2.2271714922048997, 1.3223830734966593, 0.61334214922049], "isController": false}, {"data": ["18_SEC GET /api/transactions tanpa auth -> 401", 2, 0, 0.0, 493.5, 279, 708, 493.5, 708.0, 708.0, 708.0, 2.306805074971165, 1.4395004325259515, 0.5834594867358708], "isController": false}, {"data": ["28_SEC POST /api/ai/parse-transaction tanpa auth -> 401", 2, 0, 0.0, 301.5, 292, 311, 301.5, 311.0, 311.0, 311.0, 3.0627871362940278, 1.977053024502297, 0.9989950229709035], "isController": false}, {"data": ["16_SEC GET /api/products tanpa auth -> 401", 2, 0, 0.0, 286.5, 282, 291, 286.5, 291.0, 291.0, 291.0, 2.2222222222222223, 1.3780381944444444, 0.5533854166666666], "isController": false}, {"data": ["24_SEC GET /api/customer/receipts (Anonim -> requireLogin:true)", 2, 0, 0.0, 287.0, 285, 289, 287.0, 289.0, 289.0, 289.0, 3.4129692832764507, 2.0731122013651877, 0.87990614334471], "isController": false}, {"data": ["02_GET Halaman Login Google & PWA (/login)", 20, 0, 0.0, 135.45, 58, 821, 78.5, 334.6000000000002, 797.1499999999996, 821.0, 1.6214025131738954, 18.82030299959465, 0.39268342115930277], "isController": false}, {"data": ["13_SEC GET /register ditutup ke /login", 2, 0, 0.0, 392.5, 191, 594, 392.5, 594.0, 594.0, 594.0, 1.682085786375105, 16.280422098402017, 0.4123081370899916], "isController": false}, {"data": ["03_GET Etalase Pelanggan (/dashboard/pelanggan)", 20, 0, 0.0, 396.95000000000005, 328, 651, 369.0, 505.9000000000001, 643.8999999999999, 651.0, 1.5879317189360858, 54.3478935093291, 0.40628721714966254], "isController": false}, {"data": ["17_SEC GET /api/categories tanpa auth -> 401", 2, 0, 0.0, 296.0, 286, 306, 296.0, 306.0, 306.0, 306.0, 2.2346368715083798, 1.3901012569832403, 0.5608414804469274], "isController": false}, {"data": ["30_SEC POST /api/customer/receipts/scan tanpa auth -> 401", 2, 0, 0.0, 314.0, 311, 317, 314.0, 317.0, 317.0, 317.0, 2.8530670470756063, 1.855608059914408, 0.8999420470756063], "isController": false}, {"data": ["21_SEC GET /api/reports/financial-summary tanpa auth -> 401", 2, 0, 0.0, 308.5, 298, 319, 308.5, 319.0, 319.0, 319.0, 3.2626427406199023, 2.214391313213703, 0.8666394779771616], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=galon)", 2, 0, 0.0, 1362.0, 1337, 1387, 1362.0, 1387.0, 1387.0, 1387.0, 0.3392130257801899, 1.0414899932157395, 0.09573492622116689], "isController": false}, {"data": ["08_GET API Health & Supabase DB (/api/health)", 20, 0, 0.0, 957.0500000000001, 535, 1786, 1028.5, 1236.0000000000002, 1758.9499999999996, 1786.0, 1.5267175572519083, 1.0198741650763359, 0.37720658396946566], "isController": false}, {"data": ["07_GET Android Digital Asset Links (assetlinks.json)", 20, 0, 0.0, 73.9, 37, 327, 50.0, 130.90000000000006, 317.34999999999985, 327.0, 1.6673614005835766, 1.7715714881200502, 0.4396363067944977], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=beras)", 3, 0, 0.0, 1326.0, 821, 1859, 1298.0, 1859.0, 1859.0, 1859.0, 0.2493143854400399, 0.5828697643979058, 0.07036314198454251], "isController": false}, {"data": ["04_GET Halaman Fallback Offline (/offline)", 20, 0, 0.0, 87.1, 42, 323, 69.0, 135.4, 313.64999999999986, 323.0, 1.668752607425949, 23.043126825198165, 0.4074103045473509], "isController": false}, {"data": ["22_SEC GET /api/customer/debts tanpa auth -> 401", 2, 0, 0.0, 281.0, 278, 284, 281.0, 284.0, 284.0, 284.0, 3.454231433506045, 2.361291018998273, 0.8804242227979275], "isController": false}, {"data": ["12_GET Halaman Detail Produk (/dashboard/pelanggan/produk/22222222-0030-4444-8888-000000000030)", 20, 0, 0.0, 411.90000000000003, 304, 730, 389.5, 522.1, 719.7499999999999, 730.0, 1.5175658244176342, 32.218633811366566, 0.45349134987480083], "isController": false}, {"data": ["27_SEC POST /api/chat tanpa auth -> 401", 2, 0, 0.0, 306.5, 297, 316, 306.5, 316.0, 316.0, 316.0, 3.1298904538341157, 1.9714642018779343, 0.9750342331768388], "isController": false}, {"data": ["14_SEC GET /dashboard/penjual wajib redirect /login", 2, 0, 0.0, 64.5, 60, 69, 64.5, 69.0, 69.0, 69.0, 3.0165912518853695, 1.885369532428356, 0.7659313725490196], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=telur)", 2, 0, 0.0, 1311.0, 1295, 1327, 1311.0, 1327.0, 1327.0, 1327.0, 0.3531073446327684, 0.8255263506355932, 0.09965627206920905], "isController": false}, {"data": ["19_SEC GET /api/debts tanpa auth -> 401", 2, 0, 0.0, 313.5, 309, 318, 313.5, 318.0, 318.0, 318.0, 4.201680672268908, 2.5932247899159666, 1.0340073529411766], "isController": false}, {"data": ["01_GET Landing Page (/)", 20, 0, 0.0, 313.55, 81, 1871, 196.0, 899.1000000000013, 1825.3999999999994, 1871.0, 1.591343093570974, 71.57780424490771, 0.37763317552514325], "isController": false}, {"data": ["06_GET Service Worker (/sw.js)", 20, 0, 0.0, 92.55, 37, 705, 50.5, 146.10000000000014, 677.3499999999996, 705.0, 1.6726603663126203, 5.066984820607176, 0.40509743246633767], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=kopi)", 2, 0, 0.0, 1400.0, 853, 1947, 1400.0, 1947.0, 1947.0, 1947.0, 0.37537537537537535, 1.0121205189564564, 0.10557432432432431], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=gula)", 3, 0, 0.0, 1056.0, 797, 1490, 881.0, 1490.0, 1490.0, 1490.0, 0.2801382015127463, 0.8529989378093193, 0.0787888691754599], "isController": false}, {"data": ["10_GET Cari Produk Etalase (/api/catalog?search=rokok)", 2, 0, 0.0, 1588.5, 1349, 1828, 1588.5, 1828.0, 1828.0, 1828.0, 0.3340571237681644, 0.7809890178720561, 0.09427979371972607], "isController": false}, {"data": ["09_GET Katalog Publik (/api/catalog)", 20, 0, 0.0, 1665.55, 960, 2363, 1620.0, 2349.8, 2362.9, 2363.0, 1.356944161747744, 38.072619835131285, 0.33658575887102243], "isController": false}, {"data": ["20_SEC GET /api/inventory/forecast tanpa auth -> 401", 2, 0, 0.0, 374.0, 300, 448, 374.0, 448.0, 448.0, 448.0, 3.252032520325203, 2.0483993902439024, 0.8415904471544715], "isController": false}, {"data": ["29_SEC POST /api/customer/receipts tanpa auth -> 401", 2, 0, 0.0, 298.5, 287, 310, 298.5, 310.0, 310.0, 310.0, 2.9806259314456036, 1.9560357675111772, 0.9256240685543964], "isController": false}, {"data": ["41_LOAD GET /api/catalog?stock_filter=all", 240, 0, 0.0, 1092.6750000000002, 774, 2018, 901.5, 1453.6, 1827.0, 1973.19, 9.017132551848512, 252.99925326871056, 2.3863700405770967], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1000, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
