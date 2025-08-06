// db.js
const mysql = require('mysql2');
const connection = mysql.createConnection({
 host: '127.0.0.1', // atau IP dari server MySQL kamu
 user: 'root',
 password: 'Nflp280#', // masukkan password yang kamu pakai di MySQL Workbench
 database: 'biodata_test',
});
connection.connect((err) => {
 if (err) {
 console.error(' Gagal koneksi ke database:', err.message);
 } else {
 console.log(' Terhubung ke database MySQL (Workbench).');
 }
});
module.exports = connection;