export function integrateRequirements(replaceOnce) {
  replaceOnce('function Pm(){','function Pm(){return _completion(zr,iA).answered;');
  replaceOnce('async function Dm(t=!1){','async function Dm(t=!1){if(!t&&!_checkComplete())return;');
  replaceOnce('Les r\\xE9ponses vides valent 0 point.','Toutes les questions sont renseignées.');
  replaceOnce('<button class="linkbtn" data-clear-selection>', '<button class="btn small light" data-delete-selection>Supprimer les copies sélectionnées</button><button class="linkbtn" data-clear-selection>');
  replaceOnce('<td><button class="linkbtn" data-reset="${e.id}"', '<td><button class="btn light small" data-delete-copies="${e.id}" ${e.sessionId?"":"disabled"}>Supprimer les copies</button> <button class="linkbtn" data-reset="${e.id}"');
  replaceOnce('if(e.dataset.reset){','if(e.hasAttribute("data-delete-selection")||e.dataset.deleteCopies){await _deleteCopies(e);return}if(e.dataset.reset){');
  replaceOnce('function K3(){return', 'function K3(){return _classListsHTML()+');
  replaceOnce('if(e.dataset.reset){','if(e.dataset.clearClass){await _clearClassList(e);return}if(e.dataset.reset){');
  replaceOnce('A.alreadyImported?', 'A.reactivated?"Liste réactivée. Les copies existantes sont conservées.":A.alreadyImported?');
  replaceOnce('<strong dir="auto">${Ze(e.name)}</strong><small>', '<strong dir="auto">${Ze(e.name)}</strong>${e.active===false?\'<small>Ancienne liste · copies conservées</small>\':""}<small>');

  replaceOnce('<input id="teacher-search"', '<button class="btn dark small" data-add-student>Ajouter un élève</button><button class="btn light small" data-current-roster>Liste actuelle Excel</button><input id="teacher-search"');
  replaceOnce('<td><button class="btn light small" data-delete-copies=', '<td><button class="btn light small" data-move-student="${e.id}">Changer de classe</button> <button class="btn light small" data-delete-copies=');
  replaceOnce('if(e.dataset.reset){','if(e.hasAttribute("data-add-student")||e.dataset.moveStudent){_openStudentDialog(e.dataset.moveStudent||"");return}if(e.hasAttribute("data-current-roster")){_exportCurrentRoster();return}if(e.dataset.reset){');
}
