var arr = [
  {
    Team : 'CSK',
    primary : 'yellow',
    secondary: 'skyblue',
  },
   {
    Team : 'MI',
    primary : 'gray',
    secondary: 'pink',
  },
   {
    Team : 'SRH',
    primary : 'orange',
    secondary: 'green',
  },
   {
    Team : 'KKR',
    primary : 'gray',
    secondary: 'blue',
  }]
  var btn = document.querySelector('button')
  var h2 = document.querySelector('h2')
  btn.addEventListener('click',function (){
    var num = Math.floor(Math.random() * arr.length)

    var winner = arr[num]
    h2.innerHTML = winner.Team
    h2.style.backgroundColor = winner.primary
    h2.style.color = winner.secondary
  })
  

  

  

  

