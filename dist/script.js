
defineStore('users', ({signal, computed, effect}) => {

    const items = signal([]);
    const count = computed(() => items.value.length)
    const add = (user = {}) => items.value = [ ...items.value,  user ];

    add({ name:'Иван',  birth:'10.01.2000' })
  
    effect(() => console.log('Кол-во пользователей', count.value));
  
    return {
        items,
        count,
        add
    };
})

defineComponent('modal-component', ({html, useProps}) => {
    return () => html`    `
})

defineComponent('user-item', ({html, useProps}) => {
    const {data} = useProps(['data']);
    return () => html`<pre>${JSON.stringify(data, null, 4)}</pre>`
})

defineComponent('users-list', ({html, signal, self, useStore, defineProps }) => {

    const userStore = useStore('users');
    
    const onSubmit = (event) => {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(event.target);
        const fields = Object.fromEntries(formData.entries());   
        userStore.add(fields);
        form.reset();
    }

    return () => html`
        ${userStore.items.value.map(u => html`<user-item .data=${u}/>`)}
        <br>
        <div>
            <h3>Добавить пользователя</h3>
            <form onsubmit="${onSubmit}" >
                <input type="text" placeholder="Имя" name="name" class="input" required  >
                <br>
                <input type="date" placeholder="Д.р" name="birth" class="input" required >
                <br>
                <button type="submit" >Добавить</button>
            </form>
        </div>
        <br><br>
    `
})


