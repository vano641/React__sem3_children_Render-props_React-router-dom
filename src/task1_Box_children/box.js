function Box({children}) {
    return ( 
        <div style={{width: '400px',border:'2px solid #000', padding:'16px'}}>
            {children}
        </div>
    );
}

export default Box;