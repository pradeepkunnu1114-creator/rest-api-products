const http = require('http');

// In-memory data store for products
let products = [
  { id: 1, name: 'Laptop', price: 999.99, quantity: 50 },
  { id: 2, name: 'Mouse', price: 29.99, quantity: 200 },
  { id: 3, name: 'Keyboard', price: 79.99, quantity: 150 }
];

let nextId = 4;

const server = http.createServer((req, res) => {
  const pathname = req.url.split('?')[0];

  // Helper to send JSON response
  const sendJson = (data, statusCode = 200) => {
    res.writeHead(statusCode, {
      'Content-Type': 'application/json'
    });
    res.end(JSON.stringify(data, null, 2));
  };

  // Helper to read request body
  const readBody = (callback) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        const data = body ? JSON.parse(body) : null;
        callback(data);
      } catch (e) {
        callback(null);
      }
    });
  };

  // Handle each HTTP method
  if (req.method === 'GET') {
    if (pathname === '/products') {
      sendJson(products);
    } else if (pathname.match(/^\/products\/(\d+)$/)) {
      const id = parseInt(pathname.split('/')[2]);
      const product = products.find(p => p.id === id);
      if (product) {
        sendJson(product);
      } else {
        sendJson({ error: 'Product not found' }, 404);
      }
    } else {
      sendJson({ error: 'Not found' }, 404);
    }
  }
  else if (req.method === 'POST') {
    if (pathname === '/products') {
      readBody((data) => {
        if (!data || !data.name || data.price === undefined || data.quantity === undefined) {
          sendJson({ error: 'Missing required fields: name, price, quantity' }, 400);
          return;
        }
        const newProduct = { id: nextId++, name: data.name, price: data.price, quantity: data.quantity };
        products.push(newProduct);
        sendJson(newProduct, 201);
      });
    } else {
      sendJson({ error: 'Not found' }, 404);
    }
  }
  else if (req.method === 'PUT') {
    if (pathname.match(/^\/products\/(\d+)$/)) {
      const id = parseInt(pathname.split('/')[2]);
      readBody((data) => {
        const index = products.findIndex(p => p.id === id);
        if (index === -1) {
          sendJson({ error: 'Product not found' }, 404);
          return;
        }
        if (!data) {
          sendJson({ error: 'Invalid JSON' }, 400);
          return;
        }
        products[index] = { 
          id: id, 
          name: data.name !== undefined ? data.name : products[index].name,
          price: data.price !== undefined ? data.price : products[index].price,
          quantity: data.quantity !== undefined ? data.quantity : products[index].quantity
        };
        sendJson(products[index]);
      });
    } else {
      sendJson({ error: 'Not found' }, 404);
    }
  }
  else if (req.method === 'DELETE') {
    if (pathname.match(/^\/products\/(\d+)$/)) {
      const id = parseInt(pathname.split('/')[2]);
      const index = products.findIndex(p => p.id === id);
      if (index === -1) {
        sendJson({ error: 'Product not found' }, 404);
        return;
      }
      const deleted = products.splice(index, 1)[0];
      sendJson({ message: 'Product deleted', product: deleted });
    } else {
      sendJson({ error: 'Not found' }, 404);
    }
  }
  else {
    sendJson({ error: 'Method not allowed' }, 405);
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
  console.log('Endpoints:');
  console.log('  GET    /products');
  console.log('  GET    /products/:id');
  console.log('  POST   /products');
  console.log('  PUT    /products/:id');
  console.log('  DELETE /products/:id');
});

module.exports = server;
