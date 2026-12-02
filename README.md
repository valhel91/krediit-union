# krediit-union

Demo pages for the Glia visitor widget, including authenticated visitors.

## Authenticated visitor setup

`server.js` signs visitor JWTs with an ES256 private key. That key must never be
committed: anyone holding it can log in to the site as any visitor.

1. Generate a key pair (once, locally):

   ```sh
   openssl ecparam -name prime256v1 -genkey -noout -out private_key.pem
   openssl ec -in private_key.pem -pubout -out public_key.pem
   ```

2. Paste the contents of `public_key.pem` into the site's visitor authentication
   settings in Glia.
3. Run the token server: `npm install express cors jsonwebtoken && node server.js`.
   It reads `private_key.pem` from this folder, or from `GLIA_PRIVATE_KEY_PATH`.
4. To check a token: `python verify_token.py <token>`.

`*.pem` files are gitignored.
