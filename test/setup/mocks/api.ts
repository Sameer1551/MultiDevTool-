import { rest } from 'msw';

// Mock API responses for testing
export const handlers = [
  // Mock REST API endpoints
  rest.get('/api/users', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          role: 'developer'
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane@example.com',
          role: 'manager'
        }
      ])
    );
  }),

  rest.post('/api/users', (req, res, ctx) => {
    return res(
      ctx.status(201),
      ctx.json({
        id: 3,
        name: 'New User',
        email: 'new@example.com',
        role: 'developer'
      })
    );
  }),

  rest.put('/api/users/:id', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        id: req.params.id,
        name: 'Updated User',
        email: 'updated@example.com',
        role: 'developer'
      })
    );
  }),

  rest.delete('/api/users/:id', (req, res, ctx) => {
    return res(ctx.status(204));
  }),

  // Mock GraphQL endpoint
  rest.post('/graphql', (req, res, ctx) => {
    const { query } = req.body as any;
    
    if (query.includes('getUsers')) {
      return res(
        ctx.status(200),
        ctx.json({
          data: {
            users: [
              {
                id: '1',
                name: 'John Doe',
                email: 'john@example.com'
              }
            ]
          }
        })
      );
    }

    return res(
      ctx.status(400),
      ctx.json({
        errors: [{ message: 'Invalid query' }]
      })
    );
  }),

  // Mock error responses
  rest.get('/api/error', (req, res, ctx) => {
    return res(
      ctx.status(500),
      ctx.json({
        error: 'Internal Server Error',
        message: 'Something went wrong'
      })
    );
  }),

  // Mock delayed responses
  rest.get('/api/slow', (req, res, ctx) => {
    return res(
      ctx.delay(1000),
      ctx.status(200),
      ctx.json({ message: 'Slow response' })
    );
  }),

  // Mock file upload
  rest.post('/api/upload', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        filename: 'uploaded-file.json',
        size: 1024,
        url: '/files/uploaded-file.json'
      })
    );
  }),

  // Mock authentication
  rest.post('/api/auth/login', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        token: 'mock-jwt-token',
        user: {
          id: 1,
          name: 'Test User',
          email: 'test@example.com'
        }
      })
    );
  }),

  rest.post('/api/auth/logout', (req, res, ctx) => {
    return res(ctx.status(200));
  }),

  // Mock validation endpoints
  rest.post('/api/validate/json', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        valid: true,
        errors: []
      })
    );
  }),

  rest.post('/api/validate/schema', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        valid: true,
        errors: []
      })
    );
  })
];

// Mock data for testing
export const mockData = {
  users: [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'developer',
      createdAt: '2025-01-01T00:00:00Z'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'manager',
      createdAt: '2025-01-02T00:00:00Z'
    }
  ],
  
  posts: [
    {
      id: 1,
      title: 'Test Post',
      content: 'This is a test post',
      authorId: 1,
      published: true
    }
  ],

  schemas: {
    user: {
      type: 'object',
      properties: {
        id: { type: 'number' },
        name: { type: 'string' },
        email: { type: 'string', format: 'email' },
        role: { type: 'string', enum: ['developer', 'manager', 'admin'] }
      },
      required: ['name', 'email', 'role']
    }
  }
};

// Helper functions for tests
export const createMockResponse = (data: any, status = 200) => {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data))
  };
};

export const createMockError = (message: string, status = 500) => {
  return {
    ok: false,
    status,
    json: () => Promise.resolve({ error: message }),
    text: () => Promise.resolve(JSON.stringify({ error: message }))
  };
};

