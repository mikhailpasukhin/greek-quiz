module.exports = {
  apps: [
    {
      name: "greek-quiz",
      cwd: "/home/web/apps/greek-quiz",
      script: "npm",
      args: "start",
      interpreter: "none",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",
      kill_timeout: 5000,
      env: {
        NODE_ENV: "production",
        PORT: "3001"
      },
      out_file: "/home/web/apps/greek-quiz/logs/out.log",
      error_file: "/home/web/apps/greek-quiz/logs/error.log",
      merge_logs: true,
      time: true
    }
  ]
};
