// const mysql = require('mysql2');

// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: '123456',
//     database: 'quanly_datvexemphim'
// });

// connection.connect((err) => {
//     if(err){
//         console.log(err);
//     }else{
//         console.log('Kết nối MySQL thành công');
//     }
// });

// module.exports = connection;


require('dotenv').config();

const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 4000),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
        minVersion: 'TLSv1.2'
    }
});

connection.connect((err) => {
    if (err) {
        console.error('Lỗi kết nối TiDB Cloud:', err.message);
    } else {
        console.log('Kết nối TiDB Cloud thành công!');
    }
});

module.exports = connection;
