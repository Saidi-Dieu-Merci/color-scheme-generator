const colorInput = document.getElementById('color-input')
const inputTheme = document.getElementById('input-theme')
const formInput = document.getElementById('form-input')
let colorsArray = []


formInput.addEventListener('submit', function(e){
    e.preventDefault()
    const color = colorInput.value.slice(1)
    const theme = inputTheme.value.toLowerCase()
    const dataApi = []
    
    
    fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${theme}&count=5`)
        .then(res => res.json())
        .then(data => {
            dataApi.push(data)
            colorsArray = dataApi[0].colors
            renderColorScheme()
        })
})



function renderColorScheme() {
    let html = ""
    html = colorsArray.map(function(color) {
        const value = color.hex.value
        const clean = color.hex.clean
        
        return `
            <div id="color-container">
                <div id="color-clean" style="background-color: ${value};"></div>
                <p id="color-value">${value}</p>
            </div>
        `
    }).join("")
    
    document.getElementById("color-palette").innerHTML = html
}
