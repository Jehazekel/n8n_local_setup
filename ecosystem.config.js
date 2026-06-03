module.exports = {
  apps: [{
    name: "n8n",
      script: "cmd.exe",
      args: "/c n8n start",
      interpreter: "none",
      env: {
        N8N_PORT: "5678", // default port
        
        // PostgreSQL Production Database Configuration
        DB_TYPE: "postgresdb",
        DB_POSTGRESDB_HOST: "127.0.0.1",
        DB_POSTGRESDB_PORT: "5432",
        DB_POSTGRESDB_DATABASE: "n8n_database",
        DB_POSTGRESDB_USER: "postgres",
        DB_POSTGRESDB_PASSWORD: "", //

        // Redis Queue Mode Configuration (Scaling)
        EXECUTOR_PROCESS: "queue",
        QUEUE_BULL_REDIS_HOST: "127.0.0.1",
        QUEUE_BULL_REDIS_PORT: "6379",  // default Redis port
        QUEUE_BULL_REDIS_PASSWORD: "", // empty

    }
  }]
}