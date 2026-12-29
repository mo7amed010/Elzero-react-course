function About({ loggedInUser }) {
    return (
        <h1>this is the About page , Hello {loggedInUser ? loggedInUser.firstName : "Guest"}</h1>
        
    )
}
export default About;