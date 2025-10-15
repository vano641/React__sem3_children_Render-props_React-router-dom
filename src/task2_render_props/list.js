function List({listItems, renderItem}) {
    return ( 
        <div>
            <h2>Элементы списка</h2>
            <ul>
                {listItems.map((item, index) => ( 
                    <li key={index}>
                        {renderItem(item, index)}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default List;