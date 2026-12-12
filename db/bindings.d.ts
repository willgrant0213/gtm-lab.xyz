// D1 is optional. getDb checks the binding before creating a client.
declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
  }
}
