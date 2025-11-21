import { githubApi } from "../../api/github.api"
import { sleep } from "../../helpers/sleep";
import { GithubIssue, State } from "../interfaces/issue.interface";

export const getIssues = async (state : State, labels : string[]| undefined, page : number) : Promise<GithubIssue[]> => {
    await sleep(1);
    //añadimos los parametros (filtros) a la get request
    const params = new URLSearchParams();
    
    if (state !== State.All) params.append('state', state); 
    if(labels && labels.length > 0 ) params.append('labels', labels.join(','));
    
    params.append('page', `${page}`);
    params.append('per_page', '5');
    




    const { data } = await githubApi.get<GithubIssue[]>('/issues', {
        params
    });
    return data;
}
