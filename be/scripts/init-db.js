require('dotenv').config();
const { Sequelize } = require('sequelize');

const dbName = process.env.DB_NAME;
const dbUser = process.env.DB_USER;
const dbPassword = process.env.DB_PASSWORD;
const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = process.env.DB_PORT || 5432;

// Kết nối đến PostgreSQL server (không chỉ định database cụ thể)
const sequelize = new Sequelize('postgres', dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: 'postgres',
  logging: false,
});

async function createDatabase() {
  try {
    // Kiểm tra kết nối
    await sequelize.authenticate();
    console.log('✅ Đã kết nối đến PostgreSQL server');

    // Kiểm tra xem database đã tồn tại chưa
    const result = await sequelize.query(
      `SELECT 1 FROM pg_database WHERE datname = '${dbName}'`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (result.length === 0) {
      // Tạo database nếu chưa tồn tại
      await sequelize.query(`CREATE DATABASE "${dbName}"`);
      console.log(`✅ Đã tạo database: ${dbName}`);
    } else {
      console.log(`ℹ️  Database "${dbName}" đã tồn tại`);
    }

    await sequelize.close();
    console.log('✅ Hoàn tất! Bây giờ bạn có thể chạy: npm run db:migrate');
  } catch (error) {
    console.error('❌ Lỗi khi tạo database:', error.message);
    process.exit(1);
  }
}

createDatabase();

