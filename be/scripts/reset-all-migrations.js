require('dotenv').config();
const { Sequelize } = require('sequelize');
const config = require('../config/config');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

// Kết nối đến database
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: false,
  }
);

async function resetAllMigrations() {
  try {
    await sequelize.authenticate();
    console.log('✅ Đã kết nối đến database\n');

    // Đóng tất cả kết nối trước
    console.log('🔌 Đang đóng tất cả kết nối...');
    await sequelize.query(`
      SELECT pg_terminate_backend(pg_stat_activity.pid)
      FROM pg_stat_activity
      WHERE pg_stat_activity.datname = '${dbConfig.database}'
      AND pid <> pg_backend_pid();
    `);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Lấy danh sách tất cả các bảng (trừ system tables)
    const [tables] = await sequelize.query(
      `SELECT table_name 
       FROM information_schema.tables 
       WHERE table_schema = 'public' 
       AND table_type = 'BASE TABLE'
       ORDER BY table_name;`
    );

    if (tables.length > 0) {
      console.log(`🗑️  Đang xóa ${tables.length} bảng...`);
      
      // Xóa tất cả bảng
      for (const table of tables) {
        try {
          await sequelize.query(`DROP TABLE IF EXISTS "${table.table_name}" CASCADE;`);
          console.log(`   ✓ Đã xóa: ${table.table_name}`);
        } catch (error) {
          console.log(`   ✗ Lỗi khi xóa ${table.table_name}: ${error.message}`);
        }
      }
      
      console.log('\n✅ Đã xóa tất cả bảng');
    } else {
      console.log('ℹ️  Không có bảng nào để xóa');
    }

    // Xóa bảng SequelizeMeta nếu còn
    try {
      await sequelize.query('DROP TABLE IF EXISTS "SequelizeMeta" CASCADE;');
      console.log('✅ Đã xóa bảng SequelizeMeta\n');
    } catch (error) {
      console.log('ℹ️  Bảng SequelizeMeta không tồn tại\n');
    }

    console.log('✅ Hoàn tất! Database đã được reset hoàn toàn.');

    await sequelize.close();
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    process.exit(1);
  }
}

resetAllMigrations();

