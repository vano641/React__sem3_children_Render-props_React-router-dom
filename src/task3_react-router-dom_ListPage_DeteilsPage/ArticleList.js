import {Link} from 'react-router-dom';

const ArticlesList = ({articles}) => (
    <div>
        <h2>Список статей</h2>
        <ul>
            {articles.map(art => (
                <li key={art.id}>
                    <Link to={`/articles/${art.id}`}>{art.title}</Link>
                </li>
            ))}
        </ul>
    </div>
);
export default ArticlesList;

