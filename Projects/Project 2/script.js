const form = document.querySelector('form');

form.addEventListener('submit', function(e){
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const results = document.querySelector('#results');
    const result = document.querySelector('#result');
    let res = 0;
    if(height === '' || height < 0 || isNaN(height))
    {
        results.innerHTML = "Please give a valid height."
    }
    else if(weight === '' || weight < 0 || isNaN(weight))
    {
        results.innerHTML = "Please give a valid weight."
    }
    else
    {
        res = (weight / ((height*height)/10000)).toFixed(2);
        results.innerHTML = `<br><br><span>BMI : ${res}</span>`
    }

    if(res < 18.6)
    {
        result.innerHTML = "<span>You are underweight</span>";
    }
    else
    {
        if(res > 25.0)
        {
            result.innerHTML = "<span>You are Overweight</span>";
        }
        else
        {
            result.innerHTML = "<span>You are normal</span>";
        }
    }
});