export default {
    namespaced : true,
     state: () =>({
        status: null,
        error: null,
        listDropdown: [],
        userList: [],
     }),
     mutations: {
        InitState(state){
            state.status = 'loading';
            state.error = null;
        },
        SET_USER(state, users) {
            state.userList = users;
            state.status = 'success';
        },
        stateError(state, error){
            state.status = 'error';
            state.error = error || null;
        },
     },
     actions:{
        async getDropdownUser({commit}){
            commit('InitState');
            try{

                const res = await this.$axios.post('http://localhost:7878/authUser/getAll/employee')
                if(res.data.success){
                    const users = res.data.message
                    .map((user)=>{
                        const idRaw = user.employee_id ?? user.id ?? user.emp_id;
                        if(!idRaw) return null;
                        const name = user.full_name || `${user.first_name} ${user.last_name || ''}`.trim();
                        return {id: String(idRaw), name};
                    })
                    .filter(Boolean);
                    commit('SET_USER', users);
                }
                return res

            }catch(error){
                commit('stateError', error);
                throw error;
            }
        },
        async addEmployeeOt ({commit}, payload){
            try{
                const res = await this.$axios.post('http://localhost:7878/manageOt/add/ot', payload)
                return res.data
            }catch(error){
                throw error

            }
        },
        async viewReportOT ({commit}, payload){
            try{
                const res = await this.$axios.post('http://localhost:7878/masterdata/report/otHours', payload)
                return res.data
            }catch(error){
                throw error
            }
        },
        async viewAllOTByMonth ({commit}, payload){
            try{
                console.log('Store action: Sending request to API with payload:', payload)
                const res = await this.$axios.post('http://localhost:7878/manageOt/get/sumEmployeeOt', payload)
                console.log('Store action: API response:', res.data)
                return res.data
            }catch(err){
                console.error('Store action: API error:', err)
                throw err
            }
        }
     },

     getters: {
        userList : (state) => state.userList,
     }
} 