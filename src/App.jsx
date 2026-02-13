import Card from './components/card'


const App = () => {

 const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payPerHourUSD: 45,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Amazon_icon.svg",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Entry Level",
    payPerHourUSD: 40,
    location: "Delhi, India"
  },
  {
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg",
    companyName: "Meta",
    datePosted: "3 weeks ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    payPerHourUSD: 60,
    location: "Remote"
  },
  {
    brandLogo: "https://download.logo.wine/logo/Apple_Inc./Apple_Inc.-Logo.wine.png",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payPerHourUSD: 55,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "10 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payPerHourUSD: 50,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg",
    companyName: "Netflix",
    datePosted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    payPerHourUSD: 80,
    location: "Remote"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg",
    companyName: "Adobe",
    datePosted: "4 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payPerHourUSD: 48,
    location: "Noida, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    companyName: "Tesla",
    datePosted: "2 months ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    payPerHourUSD: 70,
    location: "Austin, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlJIOGtHi6yLhWs9gI0Bz1T83KoUzuqCQ7IQ&s",
    companyName: "Uber",
    datePosted: "8 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    payPerHourUSD: 52,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg",
    companyName: "Airbnb",
    datePosted: "3 days ago",
    post: "Web Developer",
    tag1: "Contract",
    tag2: "Mid Level",
    payPerHourUSD: 65,
    location: "Remote"
  }
];
  
  return (
  <div className="parent">
    {jobOpenings.map(function(elem, idx){
      console.log(idx);
      
      return <div key={idx}>
        <Card company={elem.companyName} datepost={elem.datePosted} post ={elem.post} brandLogo= {elem.brandLogo} payPerHourUSD={elem.payPerHourUSD} tag1={elem.tag1} tag2={elem.tag2} location={elem.location}/>
      </div>
    })}
    
  </div>
  )
}

export default App
 