import React from 'react'
import { Route, Switch } from 'wouter'
import HomePage from './pages/Home'
import WheelPage from './pages/WheelPage'
import ResultPage from './pages/ResultPage'
import CustomEditor from './components/CustomEditor'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/custom" component={CustomEditor} />
        <Route path="/wheel/:mode" component={WheelPage} />
        <Route path="/result/:mode/:id" component={ResultPage} />
      </Switch>
    </div>
  )
}
