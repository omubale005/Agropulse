const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function testAuth() {
  console.log('Testing Supabase Auth...');
  
  // Test dummy signup
  const { data, error } = await supabase.auth.signUp({
    email: 'test' + Date.now() + '@example.com',
    password: 'password123',
  });

  if (error) {
    console.error('Signup Error:', error.message);
  } else {
    console.log('Signup Success:', data.user?.id);
  }
}

testAuth();
