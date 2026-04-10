const mysql = require('mysql2/promise');
require('dotenv').config();

const initDatabase = async () => {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });

    console.log('连接MySQL成功');

    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log('数据库创建成功');

    await connection.changeUser({ database: process.env.DB_NAME });

    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT PRIMARY KEY AUTO_INCREMENT,
        phone VARCHAR(20) UNIQUE DEFAULT NULL,
        email VARCHAR(100) UNIQUE DEFAULT NULL,
        password VARCHAR(255) NOT NULL,
        nickname VARCHAR(50) DEFAULT '织梦者',
        avatar VARCHAR(255) DEFAULT '/images/default-avatar.png',
        user_type ENUM('china', 'overseas') NOT NULL DEFAULT 'china',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;
    await connection.query(createUsersTable);
    console.log('用户表创建成功');

    const createAttractionsTable = `
      CREATE TABLE IF NOT EXISTS attractions (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name_zh VARCHAR(100) NOT NULL,
        name_en VARCHAR(100) NOT NULL,
        description_zh TEXT,
        description_en TEXT,
        image_url VARCHAR(255),
        map_x DECIMAL(5,2) NOT NULL,
        map_y DECIMAL(5,2) NOT NULL,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;
    await connection.query(createAttractionsTable);
    console.log('景点表创建成功');

    const createFavoritesTable = `
      CREATE TABLE IF NOT EXISTS favorites (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        attraction_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (attraction_id) REFERENCES attractions(id) ON DELETE CASCADE,
        UNIQUE KEY unique_favorite (user_id, attraction_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;
    await connection.query(createFavoritesTable);
    console.log('收藏表创建成功');

    const createHistoryTable = `
      CREATE TABLE IF NOT EXISTS browse_history (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        attraction_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (attraction_id) REFERENCES attractions(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;
    await connection.query(createHistoryTable);
    console.log('浏览历史表创建成功');

    const attractions = [
      ['永定门', 'Yongdingmen Gate', '永定门是北京中轴线的南端起点，始建于明嘉靖三十二年，寓意"永远安定"。', 'Yongdingmen Gate is the southern starting point of Beijing Central Axis, built in 1553 during the Ming Dynasty.', 50.00, 85.00, 1],
      ['天坛', 'Temple of Heaven', '天坛是明清两代皇帝祭天祈谷的场所，是中国现存最大的古代祭祀建筑群。', 'The Temple of Heaven is where Ming and Qing emperors prayed for good harvests, the largest ancient sacrificial building complex in China.', 65.00, 75.00, 2],
      ['先农坛', 'Altar of Agriculture', '先农坛是明清皇帝祭祀先农神的场所，与天坛东西对称。', 'The Altar of Agriculture is where Ming and Qing emperors worshipped the God of Agriculture, symmetrical to the Temple of Heaven.', 35.00, 75.00, 3],
      ['正阳门', 'Zhengyangmen Gate', '正阳门俗称前门，是北京内城的正南门，中轴线上的重要节点。', 'Zhengyangmen Gate, also known as Qianmen, is the main southern gate of Beijing Inner City.', 50.00, 65.00, 4],
      ['天安门', 'Tiananmen', '天安门是中华人民共和国的象征，坐落在中轴线上，见证历史变迁。', 'Tiananmen is the symbol of the Peoples Republic of China, located on the Central Axis.', 50.00, 55.00, 5],
      ['故宫', 'Forbidden City', '故宫又名紫禁城，是明清两代的皇家宫殿，世界文化遗产，中轴线核心。', 'The Forbidden City was the imperial palace during Ming and Qing dynasties, a UNESCO World Heritage Site.', 50.00, 45.00, 6],
      ['景山', 'Jingshan Park', '景山公园位于故宫北面，是北京中轴线上的制高点，可俯瞰紫禁城全貌。', 'Jingshan Park is located north of the Forbidden City, the highest point on Beijing Central Axis.', 50.00, 35.00, 7],
      ['北海', 'Beihai Park', '北海公园是中国现存最古老的皇家园林之一，白塔是其标志性建筑。', 'Beihai Park is one of the oldest imperial gardens in China, famous for its White Pagoda.', 40.00, 30.00, 8],
      ['钟鼓楼', 'Bell and Drum Towers', '钟鼓楼是元明清三代的报时中心，晨钟暮鼓，守护中轴线北端。', 'The Bell and Drum Towers were the timekeeping center during Yuan, Ming and Qing dynasties.', 50.00, 15.00, 9]
    ];

    for (const attr of attractions) {
      await connection.query(
        'INSERT INTO attractions (name_zh, name_en, description_zh, description_en, map_x, map_y, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
        attr
      );
    }
    console.log('景点数据插入成功');

    console.log('\n========================================');
    console.log('  数据库初始化完成！');
    console.log('========================================\n');
    
  } catch (error) {
    console.error('数据库初始化失败:', error.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
};

initDatabase();
