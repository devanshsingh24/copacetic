export default function Layout(props) {
    console.log(props)
    const { children } = props;


    return (
        <>
            <header>
                <h1 className="text-gradient">Copacetic</h1>
            </header>
            <main>
            {children}
            </main>
            <footer>
                <small>Created by</small>
                <a target="_blank" href="https://www.linkedin.com/in/devansh-singh-5996b1312//">
                    <img alt="pfp" src="https://media.licdn.com/media/AAYQAQSOAAgAAQAAAAAAAB-zrMZEDXI2T62PSuT6kpB6qg.png"  />
                    <p>Devansh Singh</p>
                    <i className="fa-brands fa-linkedin"></i>
                </a>
            </footer>
        </>
    )
}