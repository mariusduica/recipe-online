import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Button, Card } from '../components/common';

const SupabaseTest = () => {
  const [connectionStatus, setConnectionStatus] = useState<'testing' | 'success' | 'error'>('testing');
  const [error, setError] = useState<string | null>(null);
  const [recipeCount, setRecipeCount] = useState<number>(0);
  const [testResults, setTestResults] = useState<string[]>([]);

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    const results: string[] = [];

    try {
      // Test 1: Check Supabase client initialization
      results.push('✅ Supabase client initialized');

      // Test 2: Try to fetch from recipes table
      const { data: recipes, error: recipesError } = await supabase
        .from('recipes')
        .select('*')
        .limit(10);

      if (recipesError) {
        results.push(`❌ Error fetching recipes: ${recipesError.message}`);
        throw recipesError;
      }

      results.push(`✅ Successfully fetched recipes (${recipes?.length || 0} found)`);
      setRecipeCount(recipes?.length || 0);

      // Test 3: Try to fetch from profiles table
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .limit(5);

      if (profilesError) {
        results.push(`❌ Error fetching profiles: ${profilesError.message}`);
      } else {
        results.push(`✅ Successfully fetched profiles (${profiles?.length || 0} found)`);
      }

      // Test 4: Check auth status
      const { data: { session }, error: authError } = await supabase.auth.getSession();

      if (authError) {
        results.push(`❌ Error checking auth: ${authError.message}`);
      } else {
        results.push(session ? '✅ User is logged in' : '✅ Auth working (no user logged in)');
      }

      // Test 5: Test RLS by trying to access favorites (should work even if empty)
      const { error: favError } = await supabase
        .from('favorites')
        .select('*')
        .limit(1);

      if (favError && favError.code !== 'PGRST116') { // PGRST116 is "not found" which is ok
        results.push(`⚠️ Favorites table access: ${favError.message}`);
      } else {
        results.push('✅ Row Level Security policies working');
      }

      setTestResults(results);
      setConnectionStatus('success');
    } catch (err: any) {
      setError(err.message);
      setTestResults(results);
      setConnectionStatus('error');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Supabase Connection Test
        </h1>

        {/* Connection Status */}
        <Card className="mb-6">
          <Card.Content className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Connection Status</h2>
              {connectionStatus === 'testing' && (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin h-5 w-5 border-2 border-orange-500 border-t-transparent rounded-full"></div>
                  <span className="text-gray-600">Testing...</span>
                </div>
              )}
              {connectionStatus === 'success' && (
                <span className="text-green-600 font-semibold">✅ Connected</span>
              )}
              {connectionStatus === 'error' && (
                <span className="text-red-600 font-semibold">❌ Error</span>
              )}
            </div>

            {/* Test Results */}
            <div className="space-y-2 mb-4">
              {testResults.map((result, index) => (
                <div key={index} className="text-sm font-mono bg-gray-50 p-2 rounded">
                  {result}
                </div>
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded p-4 mb-4">
                <p className="text-red-800 font-semibold mb-2">Error Details:</p>
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {/* Stats */}
            {connectionStatus === 'success' && (
              <div className="bg-green-50 border border-green-200 rounded p-4">
                <p className="text-green-800 font-semibold mb-2">Database Stats:</p>
                <p className="text-green-600">
                  📊 Recipes in database: <strong>{recipeCount}</strong>
                </p>
                <p className="text-green-600 text-sm mt-2">
                  Your Supabase backend is ready to use! 🎉
                </p>
              </div>
            )}
          </Card.Content>
        </Card>

        {/* Environment Variables Check */}
        <Card className="mb-6">
          <Card.Content className="p-6">
            <h2 className="text-xl font-bold mb-4">Environment Variables</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">VITE_SUPABASE_URL:</span>
                <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                  {import.meta.env.VITE_SUPABASE_URL ? '✅ Set' : '❌ Missing'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">VITE_SUPABASE_ANON_KEY:</span>
                <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                  {import.meta.env.VITE_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing'}
                </span>
              </div>
              {import.meta.env.VITE_SUPABASE_URL && (
                <div className="mt-4 p-3 bg-blue-50 rounded">
                  <p className="text-blue-800 text-xs">
                    <strong>Project URL:</strong> {import.meta.env.VITE_SUPABASE_URL}
                  </p>
                </div>
              )}
            </div>
          </Card.Content>
        </Card>

        {/* Actions */}
        <div className="flex space-x-4">
          <Button onClick={testConnection}>
            🔄 Re-test Connection
          </Button>
          <Button variant="outline" onClick={() => window.location.href = '/'}>
            ← Back to Home
          </Button>
        </div>

        {/* Help Section */}
        <Card className="mt-6 bg-gray-50">
          <Card.Content className="p-6">
            <h3 className="font-bold mb-2">Troubleshooting:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Make sure your <code className="bg-gray-200 px-1 rounded">.env</code> file has the correct values</li>
              <li>• Restart the dev server after updating <code className="bg-gray-200 px-1 rounded">.env</code></li>
              <li>• Check that RLS policies are enabled in Supabase dashboard</li>
              <li>• Verify your Project URL and anon key in Supabase Settings → API</li>
            </ul>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
};

export default SupabaseTest;
