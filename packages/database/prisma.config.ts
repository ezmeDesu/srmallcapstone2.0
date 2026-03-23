interface DatabaseConfig {
  datasources: {
    db: {
      url: string;
    };
  };
}

const config: DatabaseConfig = {
  datasources: {
    db: {
      url: process.env.DATABASE_URL || ''
    }
  }
}

export default config
