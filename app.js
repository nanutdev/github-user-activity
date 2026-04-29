// fetch data
const fetchGithub = async (user) => {
   try {
      const res = await fetch(`https://api.github.com/users/${user}/events`, {
         headers: {
            'User-Agent': 'node.js',
         },
      });

      if (!res.ok) throw new Error(`Error : ${res.status}`);

      const data = await res.json();

      return {
         status: 'success',
         data: data,
      };
   } catch (error) {
      return {
         status: 'error',
         message: error.message,
      };
   }
};

async function renderData() {
   const newData = [];

   const result = await fetchGithub(process.argv[3]);

   if (result.status == 'error') {
      console.log(result.message);
      return;
   }

   result.data.forEach((element) => {
      let action;
      switch (element.type) {
         case 'PushEvent':
            const commits = element.payload.commits.length;
            action = `Pushed ${commits} commits to ${element.repo.name}`;
            break;
         case 'WatchEvent':
            action = `Stared ${element.repo.name}`;
            break;
         case 'ForkEvent':
            action = `Forked ${element.repo.name}`;
            break;
         case 'CreateEvent':
            action = `Created ${element.payload.ref_type} in ${element.repo.name}`;
            break;
         default:
            action = `${element.type.replace('Event', '')} in ${element.repo.name}`;
            break;
      }
      console.log(action);
   });
}

renderData();
