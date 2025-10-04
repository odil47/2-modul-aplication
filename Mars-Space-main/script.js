let studets = [
    {
        id: 1,
        names: 'Elka ',
        surname: 'baxa',
        age: 14,
        coins: 200,
        img: 'https://i.pinimg.com/236x/1c/3e/0f/1c3e0f4a5a4f0b6d1f3e2e8f4b6e8f4b.jpg',
        position: 'bot',
        reyting: ' ⭐⭐⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: 'html css js ',
        login: 'elka07',
        password: 81080

    },
    {
        id: 2,
        names: 'pokemon ',
        surname: 'pikachu',
        age: 15,
        coins: 10,
        img: 'https://i.pinimg.com/236x/1c/3e/0f/1c3e0f4a5a4f0b6d1f3e2e8f4b6e8f4b.jpg',
        position: 'hardbot',
        reyting: ' ⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: 'exel',
        login: 'pikachu07',
        password: 12345,



    },
    {
        id: 3,
        names: 'Anime ',
        surname: 'Sakura',
        age: 15,
        coins: 200,
        img: 'https://i.pinimg.com/236x/1c/3e/0f/1c3e0f4a5a4f0b6d1f3e2e8f4b6e8f4b.jpg',
        position: 'hardbot',
        reyting: ' ⭐⭐⭐⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: 'html css js ',
        login: 'sakura07',
        password: 54321



    },
    {
        id: 4,
        names: 'Professor ',
        surname: 'Usmanov',
        age: 15,
        coins: 1,
        img: 'https://i.pinimg.com/236x/1c/3e/0f/1c3e0f4a5a4f0b6d1f3e2e8f4b6e8f4b.jpg',
        position: 'EasyBot',
        reyting: ' ⭐',
        group: 2879,
        teacherName: 'TambiMasayev',
        course: '1c ',
        login: 'usmanov07',
        password: 11111


    }
]




function login() {
    let passwordid = document.querySelector('#password')
    let Loginid = document.querySelector('.input')
    let btn = document.querySelector('.last-button')
    btn.addEventListener('click', () => {
        let loginValue = Loginid.value
        let paswordValue = passwordid.value
        let found = studets.find((e) => e.login === loginValue && e.password === +paswordValue)
        console.log(found);
        if (!found) {
            passwordid.style.border = '2px solid red'
            Loginid.style.border = '2px solid red'
            let eroor = document.querySelector('.eroor')
            eroor.innerHTML = 'Login yoki parol xato'
            setTimeout(() => {
                passwordid.style.border = 'none'
                Loginid.style.border = 'none'
                eroor.innerHTML = ''

            }, 3000)
        } else {
            let local = localStorage.setItem('users', JSON.stringify(found))
            console.log(local);
            
            
            let newWeb = document.querySelector('.new-web');
            let newText = document.querySelector('.new-text');

            
            newWeb.classList.add = 'keyingi'
            newWeb.style.width = '300px'
            newWeb.style.padding = '10px'
            
            setTimeout(() => {



                window.location.href = '../about.html'
                
            }, 3000);

        }

    })

}

login()