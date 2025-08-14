// api/auth/login.js
const { supabase } = require('client/lib/supabase');

module.exports = async (req, res) => {
  // 1. Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(404).end(); // Explicit 404 for wrong methods
  }

  try {
    // 2. Get credentials from request
    const { identifier, password } = req.body;
    
    // 3. Validate input
    if (!identifier || !password) {
      return res.status(400).json({ 
        error: 'Both email and password are required' 
      });
    }

    // 4. Authenticate with Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email: identifier,
      password: password
    });

    if (error) throw error;

    // 5. Return success response
    return res.status(200).json({
      user: data.user,
      session: data.session
    });

  } catch (error) {
    // 6. Handle errors
    console.error('Login error:', error.message);
    return res.status(401).json({ 
      error: 'Invalid email or password' 
    });
  }
};