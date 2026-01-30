export default function GoalList({
    goals,
    onUpdate,
    onDeleete
}) {
    return (
        <ul style={{ padding: 0 }}>
            {
                gials.map((goal) => (
                    <goalItem
                        goal={goals}
                        onUpdate={onUpdate}
                        onDeleete={onDeleete}
                    
                ))
            }
        </ul>
    )
}