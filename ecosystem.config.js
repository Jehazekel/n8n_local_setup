module.exports = {
  apps: [{
    name: "n8n",
      script: "cmd.exe",
      args: "/c n8n start",
      interpreter: "none",
  }]
}