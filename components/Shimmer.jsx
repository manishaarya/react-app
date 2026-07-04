export const Shimmer = () => {
    return (
        <div className="shimmer-container" style={{display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '20px'}}>
            {Array.from({length: 10}).map((_, index) => (
                <div key={index} className="shimmer-card" style={{width: '200px', height: '200px', backgroundColor: '#f0f0f0'}}></div>
            ))}  
        </div>
    )
}