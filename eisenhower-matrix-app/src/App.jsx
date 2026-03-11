import { TaskProvider } from './context/TaskContext';
import Layout from './components/Layout';

function App() {
    return (
        <TaskProvider>
            <Layout />
        </TaskProvider>
    );
}

export default App;
