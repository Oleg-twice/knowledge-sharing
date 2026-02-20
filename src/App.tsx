import './App.css'
import { useState } from 'react'
import { LiveGames } from './features/components/LiveGames/LiveGames'
import { UpdateInfo } from './features/components/UpdateInfo'
import { UsersList } from './features/components/UsersList/UsersList'


function App() {
    const [activeComponent, setActiveComponent] = useState<'optimistic' | 'transition' | 'effectEvent' | null>(null)

    return (
        <>
        <div>
            <h2 style={{ textAlign: "center" }}>Let's learn React 19v</h2>
			<div style={{ textAlign: "center", marginBottom: 20, display: "flex", justifyContent: "center", gap: 10 }}>
			
            <button onClick={() => setActiveComponent('optimistic')}>
				useOptimistic</button>
            <button onClick={() => setActiveComponent('transition')}>useTransition</button>
            <button onClick={() => setActiveComponent('effectEvent')}>useEffectEvent</button>
			</div>
        </div>
            <div style={{ maxWidth: 600, margin: "0 auto" }}>    
                    <h2 style={{ textAlign: "center" }}>
                        {activeComponent === 'optimistic' && 'Use Optimistic'}
                        {activeComponent === 'transition' && 'Use Transition'}
                        {activeComponent === 'effectEvent' && 'Use Effect Event'}
                    </h2>                    
                    {activeComponent === 'optimistic' && <UpdateInfo/>}
                    {activeComponent === 'transition' && <UsersList/>}
                    {activeComponent === 'effectEvent' && <LiveGames />}
            </div>
        </>
    )
}

export default App
