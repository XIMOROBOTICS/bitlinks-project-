"use client"

import React, { useState, useEffect } from 'react'

const GitHubLogin = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState(null)

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('github_token')
    if (token) {
      // Fetch user data
      fetchUserData(token)
    }
  }, [])

  const fetchUserData = async (token) => {
    try {
      const response = await fetch('https://api.github.com/user', {
        headers: {
          'Authorization': `token ${token}`
        }
      })
      const data = await response.json()
      if (data.login) {
        setUser(data)
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // For demo purposes - replace with real authentication
    try {
      // This is a mock - in production, you'd call your backend
      if (username === 'demo' && password === 'demo123') {
        const mockToken = 'mock_token_' + Date.now()
        localStorage.setItem('github_token', mockToken)
        
        // Set mock user data
        setUser({
          login: username,
          name: 'Demo User',
          avatar_url: 'https://github.com/github.png'
        })
        
        // Redirect or show success
        window.location.href = '/dashboard'
      } else {
        setError('Invalid credentials. Try demo/demo123')
        setLoading(false)
      }
    } catch (err) {
      setError('Login failed. Please try again.')
      setLoading(false)
    }
  }

  const handleGitHubOAuth = () => {
    // Replace with your GitHub OAuth credentials
    const CLIENT_ID = 'YOUR_GITHUB_CLIENT_ID'
    const REDIRECT_URI = 'http://localhost:3000/auth/callback'
    const SCOPE = 'user repo'
    
    window.location.href = `https://github.com/login/oauth/authorize?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&scope=${SCOPE}`
  }

  const handleLogout = () => {
    localStorage.removeItem('github_token')
    setUser(null)
  }

  if (user) {
    return (
      <div className='min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-indigo-950 flex items-center justify-center py-16 px-4'>
        <div className='w-full max-w-md'>
          <div className='rounded-2xl bg-white/5 p-8 shadow-xl border border-white/10 text-center'>
            <img 
              src={user.avatar_url || 'https://github.com/github.png'} 
              alt={user.login}
              className='w-24 h-24 rounded-full mx-auto mb-4 border-2 border-purple-500'
            />
            <h2 className='text-2xl font-bold'>Welcome, {user.name || user.login}!</h2>
            <p className='text-white/60 mt-2'>@{user.login}</p>
            <button
              onClick={handleLogout}
              className='mt-6 rounded-lg bg-red-500/20 text-red-400 px-6 py-2 hover:bg-red-500/30 transition-colors'
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <main className='min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-indigo-950 flex items-center justify-center py-16 px-4'>
      <div className='w-full max-w-md'>
        {/* GitHub Logo */}
        <div className='flex justify-center mb-8'>
          <div className='flex items-center gap-3 text-white'>
            <svg className='h-12 w-12' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z'/>
            </svg>
            <span className='text-3xl font-bold'>GitHub</span>
          </div>
        </div>

        <div className='rounded-2xl bg-white/5 p-8 shadow-xl border border-white/10 backdrop-blur-sm'>
          <h1 className='text-2xl font-bold text-center mb-2'>Sign in</h1>
          <p className='text-sm text-white/60 text-center mb-8'>Sign in to your GitHub account</p>

          {/* GitHub OAuth Button */}
          <button
            onClick={handleGitHubOAuth}
            className='w-full rounded-lg bg-white text-gray-900 py-3 text-sm font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2'
          >
            <svg className='h-5 w-5' fill='currentColor' viewBox='0 0 24 24'>
              <path d='M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z'/>
            </svg>
            Sign in with GitHub
          </button>

          <div className='relative my-6'>
            <div className='absolute inset-0 flex items-center'>
              <div className='w-full border-t border-white/10'></div>
            </div>
            <div className='relative flex justify-center text-xs'>
              <span className='bg-white/5 px-4 text-white/50'>or sign in with email</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className='space-y-4'>
            <div>
              <label className='text-sm font-medium block mb-2'>Username or email address</label>
              <input
                type='text'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder='Enter your username'
                className='w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/30 transition'
                required
              />
            </div>

            <div>
              <div className='flex justify-between items-center mb-2'>
                <label className='text-sm font-medium'>Password</label>
                <a href='#' className='text-xs text-purple-400 hover:text-purple-300 transition-colors'>
                  Forgot password?
                </a>
              </div>
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Enter your password'
                className='w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/30 transition'
                required
              />
            </div>

            {error && (
              <div className='bg-red-500/10 border border-red-500/20 rounded-lg p-3'>
                <p className='text-sm text-red-400'>{error}</p>
              </div>
            )}

            <button
              type='submit'
              disabled={loading}
              className='w-full rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {loading ? (
                <span className='flex items-center justify-center gap-2'>
                  <svg className='animate-spin h-4 w-4' fill='none' viewBox='0 0 24 24'>
                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <p className='text-sm text-white/50 text-center mt-6'>
            New to GitHub?{' '}
            <a href='#' className='text-purple-400 hover:text-purple-300 transition-colors'>
              Create an account
            </a>
          </p>

          <div className='mt-4 p-3 bg-purple-500/5 border border-purple-500/10 rounded-lg'>
            <p className='text-xs text-white/40 text-center'>
              Demo credentials: username: <span className='text-purple-400'>demo</span> | password: <span className='text-purple-400'>demo123</span>
            </p>
          </div>
        </div>

        <div className='mt-8 text-center space-y-2'>
          <a
            href='https://github.com/yourusername/url-shortener'
            target='_blank'
            rel='noopener noreferrer'
            className='text-xs text-white/30 hover:text-white/50 transition-colors block'
          >
            View Source Code on GitHub
          </a>
          <p className='text-xs text-white/20'>
            Built with ❤️ using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </main>
  )
}

export default GitHubLogin