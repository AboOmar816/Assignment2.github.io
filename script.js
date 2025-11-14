document.getElementById('fetchUserBtn').addEventListener('click', fetchRandomUser);

async function fetchRandomUser() {
  try {
    const response = await fetch('https://randomuser.me/api/');
    const data = await response.json();
    const user = data.results[0];
    
    // Extracting user data
    const name = `${user.name.first} ${user.name.last}`;
    const email = user.email;
    const picture = user.picture.large;
    const location = `${user.location.city}, ${user.location.country}`;
    
    // Create user card content
    const userCard = document.getElementById('userCard');
    userCard.innerHTML = `
      <div class="card">
        <img src="${picture}" alt="${name}">
        <h2>${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Location:</strong> ${location}</p>
      </div>
    `;
    
    // Make user card visible
    userCard.style.display = 'block';
  } catch (error) {
    console.error('Error fetching random user:', error);
  }
}
