import type { Task } from '../types/task'
import './TaskCard.css'

type Props = {
    task : Task;
};

function TaskCard({task}: Props) {
    return(
        <>
        <div className='taskCard'>
            <div className='header'>
                <div className='task-title'>{task.title}</div>
                <div className='task-check'></div>
            </div>
            <div className='contents-container'>
                <div className='task-contents'>{task.description}</div>
            </div>
            <div className='button-container'>
                <button className='info-button'>information</button>
            </div>
        </div>
        </>
    )
}

export default TaskCard;