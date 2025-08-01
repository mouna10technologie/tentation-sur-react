
import './Footer.css'
function Footer(){

return(

<>  
<form>
<fieldset>
<legend> Veuillez remplire les informations suivantes:</legend>

<label for="name">NOM:   <input type="text" id="name" name="name" placeholder="Nom"/></label>
<br></br>

<label for="prenom">Prenom:   <input type="text" id="prenom" name="prenom" placeholder="Prénom"/></label>
<br></br>

<label for="nombre">téléphone: <input type="number" id="nombre" name="nombre" placeholder="tél: xx-xx-xx-xx-xx"/></label>
<br></br>

<p> Ecrire votre message ici:</p>
<textarea cols="300px"rows="300px" id='text'> Ne depasser pas 400 mots</textarea>
</fieldset>
<p className='coporyth'>@Coporygth -2025</p>

</form>

</>

)
}
export default Footer