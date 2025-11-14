require('dotenv').config();
require('reflect-metadata');
const { DataSource } = require('typeorm');
const { 
    UserSchema, 
    UserMapSchema, 
    ProgressLogSchema, 
    GyoanSchema, 
    UserMapFeedBackSchema,
    UserGyoanMapSchema,
    BadgeSchema
} = require('./schemas');

const sslOption = process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined;

const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
    database: process.env.DB_DATABASE,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: sslOption,
    entities: [
        UserSchema,
        UserMapSchema,
        ProgressLogSchema,
        GyoanSchema,
        UserMapFeedBackSchema,
        UserGyoanMapSchema,
        BadgeSchema
    ],
    synchronize: false, // 프로덕션에서는 false로 설정
    logging: process.env.NODE_ENV === 'development'
});

// 테이블 목록 정의
const TABLE_NAMES = [
    'user',
    'user_map',
    'progress_log',
    'gyoan',
    'user_map_feedback',
    'user_gyoan_map',
    'badge'
];

/**
 * 데이터베이스 연결 초기화 및 스키마 체크/생성
 */
async function initializeDatabase() {
    try {
        // 데이터베이스 연결 초기화
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
            console.log('[DB] TypeORM DataSource has been initialized successfully');
        }

        // 스키마 체크 및 생성
        await checkAndCreateSchemas();
        
        return AppDataSource;
    } catch (err) {
        console.error('[DB] Error during DataSource initialization:', err);
        throw err;
    }
}

/**
 * 테이블 존재 여부 체크 및 생성
 */
async function checkAndCreateSchemas() {
    const queryRunner = AppDataSource.createQueryRunner();
    
    try {
        // QueryRunner 연결 (필요한 경우)
        if (!queryRunner.isConnected) {
            await queryRunner.connect();
        }
        // 환경 변수로 스키마 자동 생성 여부 제어
        const AUTO_SYNC = process.env.DB_AUTO_SYNC === 'true' || process.env.NODE_ENV === 'development';
        
        if (AUTO_SYNC) {
            console.log('[DB] Checking database schema...');
            
            const missingTables = [];
            
            // 각 테이블 존재 여부 체크
            for (const tableName of TABLE_NAMES) {
                const tableExists = await queryRunner.hasTable(tableName);
                if (!tableExists) {
                    missingTables.push(tableName);
                    console.log(`[DB] Table '${tableName}' does not exist`);
                } else {
                    console.log(`[DB] Table '${tableName}' exists`);
                }
            }
            
            // 누락된 테이블이 있으면 생성
            if (missingTables.length > 0) {
                console.log(`[DB] Creating missing tables: ${missingTables.join(', ')}`);
                
                try {
                    // 임시 DataSource를 생성하여 synchronize 옵션으로 테이블 생성
                    // TypeORM에서는 synchronize: true로 설정하면 초기화 시 자동으로 동기화됩니다
                    const tempDataSource = new DataSource({
                        ...AppDataSource.options,
                        synchronize: true, // 스키마 자동 동기화 활성화 (초기화 시 자동 실행)
                        dropSchema: false // 기존 스키마 삭제하지 않음
                    });
                    
                    // 초기화 시 synchronize가 자동으로 실행됨
                    await tempDataSource.initialize();
                    
                    // 초기화 완료 후 연결 종료
                    await tempDataSource.destroy();
                    
                    console.log('[DB] Schema synchronization completed');
                } catch (syncErr) {
                    console.error('[DB] Error during schema synchronization:', syncErr.message);
                    console.warn('[DB] You may need to create tables manually using migrations or SQL scripts');
                    // 동기화 실패해도 계속 진행 (수동으로 테이블 생성 가능)
                }
            } else {
                console.log('[DB] All tables exist. Schema is up to date.');
            }
        } else {
            // 자동 동기화가 비활성화된 경우, 테이블 존재 여부만 체크
            console.log('[DB] Schema auto-sync is disabled. Checking table existence...');
            const allTablesExist = await Promise.all(
                TABLE_NAMES.map(async (tableName) => {
                    const exists = await queryRunner.hasTable(tableName);
                    if (!exists) {
                        console.warn(`[DB] WARNING: Table '${tableName}' does not exist!`);
                    }
                    return exists;
                })
            );
            
            const missingCount = allTablesExist.filter(exists => !exists).length;
            if (missingCount === 0) {
                console.log('[DB] All tables exist.');
            } else {
                console.warn(`[DB] WARNING: ${missingCount} table(s) are missing. Set DB_AUTO_SYNC=true to create them automatically.`);
            }
        }
    } catch (err) {
        console.error('[DB] Error checking/creating schemas:', err);
        throw err;
    } finally {
        await queryRunner.release();
    }
}

/**
 * 데이터베이스 연결 상태 확인
 */
async function checkDatabaseConnection() {
    try {
        if (!AppDataSource.isInitialized) {
            return { connected: false, error: 'DataSource not initialized' };
        }
        
        await AppDataSource.query('SELECT 1');
        return { connected: true };
    } catch (err) {
        return { connected: false, error: err.message };
    }
}

// 기존 초기화 코드 제거 (initializeDatabase 함수로 대체)

module.exports = { 
    AppDataSource,
    initializeDatabase,
    checkDatabaseConnection,
    checkAndCreateSchemas
};


