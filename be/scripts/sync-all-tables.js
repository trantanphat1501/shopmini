require('dotenv').config();
const sequelize = require('../src/config/sequelize');
const models = require('../src/models');

async function syncAllTables() {
  try {
    await sequelize.authenticate();
    console.log('✅ Đã kết nối đến database\n');

    console.log('🔄 Đang sync tất cả models để tạo bảng...\n');
    
    // Sync tất cả models (tạo bảng nếu chưa tồn tại)
    await sequelize.sync({ alter: false, force: false });
    
    console.log('\n✅ Đã tạo tất cả bảng từ models thành công!');
    console.log('\n📊 Các bảng đã được tạo:');
    
    const [tables] = await sequelize.query(
      `SELECT table_name 
       FROM information_schema.tables 
       WHERE table_schema = 'public' 
       AND table_type = 'BASE TABLE'
       AND table_name != 'SequelizeMeta'
       ORDER BY table_name;`
    );

    tables.forEach((table, index) => {
      console.log(`   ${index + 1}. ${table.table_name}`);
    });

    await sequelize.close();
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

syncAllTables();

