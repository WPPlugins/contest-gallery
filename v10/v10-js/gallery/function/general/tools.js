cgJsClass.gallery.function.general.tools = {
    checkSsl: function (imgUrl) {

        if(cgJsClass.gallery.vars.isSsl){
            if(imgUrl.indexOf('http://')===0){
                imgUrl = imgUrl.replace("http://", "https://");
                return imgUrl;
            }else{
                return imgUrl;
            }
        }else{
            if(imgUrl.indexOf('https://')===0){
                imgUrl = imgUrl.replace("https://", "http://");
                return imgUrl;
            }else{
                return imgUrl;
            }
        }

    },
    checkIfIE: function () {

        var ua = window.navigator.userAgent;

        var msie = ua.indexOf('MSIE ');

        if (msie > 0) {
            // IE 10 or older => return version number
            cgJsClass.gallery.vars.isIE = true;
        }

        var trident = ua.indexOf('Trident/');
        if (trident > 0) {
            // IE 11 => return version number
            var rv = ua.indexOf('rv:');
            cgJsClass.gallery.vars.isIE = true;
        }

        var edge = ua.indexOf('Edge/');
        if (edge > 0) {
            cgJsClass.gallery.vars.isIE = true;
        }

    },
    checkIfFF: function () {

        cgJsClass.gallery.vars.isFF = false;

        if(navigator.userAgent.toLowerCase().indexOf('firefox') > -1){
            cgJsClass.gallery.vars.isFF = true;
        }

    }
};