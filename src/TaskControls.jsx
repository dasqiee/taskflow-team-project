const statuses = ['To Do', 'In Progress', 'Done']

export function TaskStatus({ status, onChange }) {
    return (
        <select
            className="status-select"
            aria-label="Task status"
            value={status}
            onChange={(event) => onChange(event.target.value)}
        >
            {statuses.map((item) => (
                <option key={item} value={item}>
                    {item}
                </option>
            ))}
        </select>
    )
}

export function TaskFilter({ filter, onChange }) {
    return (
        <div className="task-filter">
            <label htmlFor="status-filter">Filter by status</label>

            <select
                id="status-filter"
                value={filter}
                onChange={(event) => onChange(event.target.value)}
            >
                <option value="All">All tasks</option>

                {statuses.map((status) => (
                    <option key={status} value={status}>
                        {status}
                    </option>
                ))}
            </select>
        </div>
    )
}