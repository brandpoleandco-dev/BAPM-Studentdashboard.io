import React, { useState } from 'react';
import { BookOpen, BarChart3, MessageSquare, Menu, Search, Download, Play, CheckCircle, Lock } from 'lucide-react';

export default function AppWireframes() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const screens = {
    dashboard: {
      name: 'Student Dashboard',
      description: 'Main home screen showing progress overview'
    },
    lessons: {
      name: 'Browse Lessons',
      description: 'Browse and download lessons by subject'
    },
    quiz: {
      name: 'Take Quiz',
      description: 'Offline-first quiz interface'
    },
    progress: {
      name: 'Progress Tracker',
      description: 'View mastery levels and progress'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Education Support Tool</h1>
          <p className="text-slate-300 text-lg">MVP Wireframes & User Interface Mockups</p>
          <p className="text-slate-400 mt-2">For Secondary School Students in Nigeria</p>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {Object.entries(screens).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setCurrentScreen(key)}
              className={`px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                currentScreen === key
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {value.name}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Phone Mockup */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border-8 border-slate-700" style={{ maxWidth: '400px', margin: '0 auto' }}>
              {/* Phone Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4 flex items-center justify-between">
                <span className="text-white font-bold text-sm">9:41</span>
                <div className="flex gap-1">
                  <div className="w-4 h-3 bg-white rounded-sm"></div>
                  <div className="w-4 h-3 bg-white rounded-sm"></div>
                  <div className="w-4 h-3 bg-white rounded-sm"></div>
                </div>
              </div>

              {/* Screen Content */}
              <div className="bg-white min-h-96">
                {currentScreen === 'dashboard' && (
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">Welcome, Chioma</h2>
                        <p className="text-sm text-slate-500">Ready to learn?</p>
                      </div>
                      <Menu className="w-6 h-6 text-slate-600" />
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-8">
                      <div className="bg-green-50 p-4 rounded-lg text-center border-l-4 border-green-500">
                        <p className="text-2xl font-bold text-green-600">12</p>
                        <p className="text-xs text-slate-600 mt-1">Lessons Done</p>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg text-center border-l-4 border-blue-500">
                        <p className="text-2xl font-bold text-blue-600">78%</p>
                        <p className="text-xs text-slate-600 mt-1">Avg Score</p>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-lg text-center border-l-4 border-orange-500">
                        <p className="text-2xl font-bold text-orange-600">5</p>
                        <p className="text-xs text-slate-600 mt-1">Day Streak</p>
                      </div>
                    </div>

                    {/* Subject Progress */}
                    <div className="space-y-4">
                      <h3 className="font-bold text-slate-900">Subject Progress</h3>
                      
                      {/* Math */}
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold text-slate-800">Mathematics</span>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Proficient</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">Weak: Algebra</p>
                      </div>

                      {/* English */}
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold text-slate-800">English</span>
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">Intermediate</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '62%' }}></div>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">Weak: Grammar</p>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button className="w-full bg-blue-500 text-white font-bold py-3 rounded-lg mt-6">
                      📚 Start Learning
                    </button>
                  </div>
                )}

                {currentScreen === 'lessons' && (
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-6">
                      <h2 className="text-xl font-bold text-slate-900">Lessons</h2>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Offline</span>
                    </div>

                    {/* Subjects */}
                    <div className="space-y-3">
                      {[
                        { icon: '🔢', name: 'Mathematics', lessons: 24 },
                        { icon: '📖', name: 'English', lessons: 20 },
                        { icon: '🧪', name: 'Biology', lessons: 18 },
                        { icon: '🌍', name: 'Social Studies', lessons: 16 }
                      ].map((subject) => (
                        <div key={subject.name} className="bg-gradient-to-r from-slate-50 to-white p-4 rounded-lg border border-slate-200 cursor-pointer hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{subject.icon}</span>
                              <div>
                                <p className="font-semibold text-slate-800">{subject.name}</p>
                                <p className="text-xs text-slate-500">{subject.lessons} lessons</p>
                              </div>
                            </div>
                            <Download className="w-5 h-5 text-blue-500" />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Storage Info */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-6 text-xs">
                      <p className="text-slate-700"><strong>Space Used:</strong> 2.4 GB of 3 GB</p>
                      <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                    </div>
                  </div>
                )}

                {currentScreen === 'quiz' && (
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-bold text-slate-900">Mathematics Quiz</h2>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">2/5</span>
                    </div>

                    {/* Progress */}
                    <div className="w-full bg-slate-200 rounded-full h-2 mb-6">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                    </div>

                    {/* Question */}
                    <div className="mb-6">
                      <p className="font-semibold text-slate-900 mb-4">What is 15 × 8?</p>
                      
                      {/* Options */}
                      <div className="space-y-2">
                        {[
                          { label: 'A', text: '100' },
                          { label: 'B', text: '120' },
                          { label: 'C', text: '140' },
                          { label: 'D', text: '160' }
                        ].map((option) => (
                          <button
                            key={option.label}
                            className="w-full text-left p-4 rounded-lg border-2 border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all"
                          >
                            <span className="font-bold text-blue-600 mr-3">{option.label}</span>
                            <span className="text-slate-800">{option.text}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-3">
                      <button className="flex-1 bg-slate-200 text-slate-700 font-semibold py-3 rounded-lg">← Previous</button>
                      <button className="flex-1 bg-blue-500 text-white font-semibold py-3 rounded-lg">Next →</button>
                    </div>

                    {/* Offline Badge */}
                    <div className="bg-green-50 text-green-700 text-xs font-semibold p-2 rounded mt-4 text-center">
                      ✓ Responses saved offline
                    </div>
                  </div>
                )}

                {currentScreen === 'progress' && (
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-slate-900 mb-6">My Progress</h2>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                        <p className="text-2xl font-bold text-green-600">78%</p>
                        <p className="text-xs text-slate-600 mt-1">Overall Score</p>
                      </div>
                      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                        <p className="text-2xl font-bold text-blue-600">12</p>
                        <p className="text-xs text-slate-600 mt-1">Quizzes Done</p>
                      </div>
                    </div>

                    {/* Subject Rankings */}
                    <h3 className="font-bold text-slate-900 mb-3">Ranking by Subject</h3>
                    <div className="space-y-3">
                      {[
                        { name: 'Mathematics', score: 85, icon: '🥇', color: 'text-yellow-600' },
                        { name: 'Biology', score: 78, icon: '🥈', color: 'text-gray-500' },
                        { name: 'English', score: 72, icon: '🥉', color: 'text-orange-600' }
                      ].map((subject) => (
                        <div key={subject.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <span className={`text-lg font-bold ${subject.color}`}>{subject.icon}</span>
                            <p className="font-semibold text-slate-800">{subject.name}</p>
                          </div>
                          <p className="font-bold text-slate-900">{subject.score}%</p>
                        </div>
                      ))}
                    </div>

                    {/* Achievement */}
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg mt-6 text-center border-2 border-purple-200">
                      <p className="text-3xl mb-2">🎯</p>
                      <p className="font-bold text-slate-900">Math Master!</p>
                      <p className="text-xs text-slate-600 mt-1">Achieved 85% in Mathematics</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Details */}
          <div className="space-y-6">
            {/* Current Screen Info */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-2">{screens[currentScreen].name}</h3>
              <p className="text-slate-300 text-sm mb-4">{screens[currentScreen].description}</p>
              
              <div className="space-y-3 text-sm">
                {currentScreen === 'dashboard' && (
                  <>
                    <p className="text-slate-300"><strong className="text-white">Features:</strong></p>
                    <ul className="text-slate-400 space-y-1 ml-4">
                      <li>✓ Personalized greeting</li>
                      <li>✓ Quick stats overview</li>
                      <li>✓ Subject progress with weak areas</li>
                      <li>✓ Learning streak tracker</li>
                      <li>✓ CTA to start learning</li>
                    </ul>
                  </>
                )}
                {currentScreen === 'lessons' && (
                  <>
                    <p className="text-slate-300"><strong className="text-white">Features:</strong></p>
                    <ul className="text-slate-400 space-y-1 ml-4">
                      <li>✓ Browse by subject</li>
                      <li>✓ Download for offline</li>
                      <li>✓ Storage tracking</li>
                      <li>✓ Lesson count per subject</li>
                      <li>✓ Offline indicator</li>
                    </ul>
                  </>
                )}
                {currentScreen === 'quiz' && (
                  <>
                    <p className="text-slate-300"><strong className="text-white">Features:</strong></p>
                    <ul className="text-slate-400 space-y-1 ml-4">
                      <li>✓ Question display</li>
                      <li>✓ Multiple choice options</li>
                      <li>✓ Progress indicator</li>
                      <li>✓ Offline response saving</li>
                      <li>✓ Navigation controls</li>
                    </ul>
                  </>
                )}
                {currentScreen === 'progress' && (
                  <>
                    <p className="text-slate-300"><strong className="text-white">Features:</strong></p>
                    <ul className="text-slate-400 space-y-1 ml-4">
                      <li>✓ Overall performance metric</li>
                      <li>✓ Subject rankings</li>
                      <li>✓ Score tracking</li>
                      <li>✓ Achievement badges</li>
                      <li>✓ Progress visualization</li>
                    </ul>
                  </>
                )}
              </div>
            </div>

            {/* Design Principles */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4">Design Principles</h3>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="text-blue-400 text-xl">📱</div>
                  <div>
                    <p className="font-semibold text-white">Offline-First</p>
                    <p className="text-slate-400">All data works without internet</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-green-400 text-xl">🔤</div>
                  <div>
                    <p className="font-semibold text-white">Low Literacy Ready</p>
                    <p className="text-slate-400">Large text, icons, simple words</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-orange-400 text-xl">📊</div>
                  <div>
                    <p className="font-semibold text-white">Progress Focused</p>
                    <p className="text-slate-400">Clear metrics & achievements</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-purple-400 text-xl">⚡</div>
                  <div>
                    <p className="font-semibold text-white">Fast & Lightweight</p>
                    <p className="text-slate-400">Works on 2G networks</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4">Platform Tech</h3>
              <div className="space-y-2 text-sm text-slate-300">
                <p><strong className="text-white">Frontend:</strong> Android (Kotlin), Offline SQLite</p>
                <p><strong className="text-white">Backend:</strong> Node.js + Firebase</p>
                <p><strong className="text-white">Sync:</strong> SMS API + HTTP</p>
                <p><strong className="text-white">Storage:</strong> Local cache (3GB)</p>
                <p><strong className="text-white">Security:</strong> AES-256 encryption</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-slate-400 text-sm">
          <p>Interactive wireframe prototype for BAPM Capstone Project</p>
          <p>Team: Adegbola Roseline, Basil Okorie, Elizabeth Afuye, Vivien Ebere</p>
        </div>
      </div>
    </div>
  );
}
