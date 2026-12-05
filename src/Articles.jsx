
import { Link, Outlet } from 'react-router-dom'

function Articles() {
  return (
    <div>
      <h1>Liste des articles</h1>
      <p>
        <Link to="/articles/1">Article 1</Link></p>
<p>
 <Link to="/articles/2">Article 2</Link> </p>
      <Outlet />
    </div>
  )
}
export default Articles
