import http from "http";
import { App } from "./app";
import { env } from "./configs";

export class Server {
  private readonly port: number;
  private readonly server: http.Server;

  constructor(app: App) {
    this.port = env.PORT;

    this.server = http.createServer(app.app);

    this.registerProcessHandlers();
  }

  /**
   * Start HTTP server
   */
  public start(): void {
    this.server.listen(this.port, () => {
      console.log(`Server running on port ${ this.port }`);
    });

    this.server.on("error", (error: NodeJS.ErrnoException) => {
      console.error("Server error:", error);
      process.exit(1);
    });
  }

  /**
   * Handle graceful shutdown
   */
  private registerProcessHandlers(): void {
    const shutdown = (signal: string): void => {
      console.log(`Received ${ signal }. Shutting down...`);

      this.server.close(() => {
        console.log("HTTP server closed");
        process.exit(0);
      });

      // Force shutdown if hanging
      setTimeout(() => {
        console.error("Force shutdown");
        process.exit(1);
      }, 10000);
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  }
}

/**
 * Entry point
 */
App.create().then((app) => {
  new Server(app).start();
});
