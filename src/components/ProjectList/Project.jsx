import "./project.css"

const Project = ({ info }) => {
    return (
        <div className="proj">
            {info.thumbnail ? 
                <div className="thumbnailcontainer">
                    <img alt={info.title} height={info.thHeight} width={info.thWidth} className="thumbnail" src={info.thumbnail}/>
                </div> : null}
            <h3 className="projecttitle">
                {info.title}
                {info.link ?
                    <a className="projectlink" aria-label={"Visit the " + info.title + " site"} target="_blank" href={info.link}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5H8.2C7.08 5 6.52 5 6.092 5.218C5.715 5.41 5.41 5.715 5.218 6.092C5 6.52 5 7.08 5 8.2V15.8C5 16.92 5 17.48 5.218 17.908C5.41 18.284 5.715 18.59 6.092 18.782C6.52 19 7.08 19 8.2 19H15.8C16.92 19 17.48 19 17.908 18.782C18.284 18.59 18.59 18.284 18.782 17.908C19 17.48 19 16.92 19 15.8V14M20 9V4M20 4H15M20 4L13 11"/></svg>
                    </a> : null}
            </h3>
            <p>{info.description}</p>
            <div className="proj-footer">
                <div className="technologies">
                    {info.technologies.map(tech => <div key={tech} className="technology">{tech}</div>)}
                </div>
                {info.github ?
                    <a className="link-hover" aria-label={"Read more about " + info.title} target="_blank" href={info.github}>
                        <svg width="1024" height="1024" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path fillRule="evenodd" clipRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" transform="scale(64)"/></svg>
                        GitHub
                    </a> : null}
            </div>
        </div>
    )
}

export default Project