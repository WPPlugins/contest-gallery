if(typeof cgJsFrontendArea == 'undefined'){
    cgJsClass = {};
}

if(typeof cgJsClass === 'undefined'){
    cgJsClass = {};
}else{
    cgJsClass = cgJsClass;
}

cgJsClass.gallery = cgJsClass.gallery || {};
cgJsClass.gallery.function = cgJsClass.gallery.function  || {};
cgJsClass.gallery.function.message = cgJsClass.gallery.function.message  || {};
cgJsClass.gallery.vars = cgJsClass.gallery.vars  || {};
cgJsClass.gallery.vars.messageContainerShown=false;

jQuery(document).ready(function($){ //   return false;

    if(typeof cgJsFrontendArea == 'undefined'){
        return;
    }

    cgJsClass.gallery.function.message.clickClose();

});
