let cityName = document.getElementById('cityName')
let form = document.getElementById('form')


 form.addEventListener('submit', (e)=>{
      e.preventDefault()
            let val = cityName.value
        
           searchTemp(val)
        })