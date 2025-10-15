import {BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Box from './task1_Box_children/box';
import List from './task2_render_props/list';
import ArticlesDetails from './task3_react-router-dom_ListPage_DeteilsPage/ArticlesDetail';
import ArticlesList from './task3_react-router-dom_ListPage_DeteilsPage/ArticleList';

function App() {
  // для task2
  // const liElements = [1, 2, 3, 4, 5, 6, 7];

  // const renderItem = (item, index) => {
  //   const style = {color: index % 2 === 0 ? 'blue' : 'red'};
  //   return (
  //     <div style={style}>
  //       {item} - Уникальный стиль
  //     </div>
  //   )
  // }

  /// task3
  const articles = [
    {id:1, title:'Статья 1', content:'содержимое статьи 1'},
    {id:2, title:'Статья 2', content:'содержимое статьи 2'},
    {id:3, title:'Статья 3', content:'содержимое статьи 3'},
  ];

  return (
    <div className="App">
      <div>
        {/* task1 */}
          {/* <Box>
              <h1>Используем Children</h1>
              <p>Заголовок и параграф это children которые передаются в компонент со стилями</p>
          </Box>

          <Box>
              <img width="100%" alt="Picture background" aria-hidden="true" src="https://avatars.dzeninfra.ru/get-zen_doc/271828/pub_67e2ea4b6a19b21a9df7cec5_67e2eb2c273e9605a88f4082/scale_1200" />
          </Box> */}

          {/* task2 */}
          {/* <List listItems={liElements} renderItem={renderItem}/> */}
          
          {/* task3 */}
        <Router>
          <div>
            <h1>Приложение для просмотра статей</h1>
          </div>
          <Routes>
            <Route path="/articles/:id" element={<ArticlesDetails articles={articles}/>}/>
            <Route path="*" element={<ArticlesList articles={articles}/>}/>
          </Routes>
        </Router>
      </div>
    </div>
  );
}

export default App;
