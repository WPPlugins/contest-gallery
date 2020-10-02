<?php

function cg1l_sanitize_post ($POST) {

    if(is_array($POST)){
        foreach($POST as $key => $value){
            if(is_array($POST[$key])){
                $POST[$key] = cg1l_sanitize_post($POST[$key] );
            }else{
                $POST[$key] = sanitize_text_field($value);
            }
        }
    }

    return $POST;

}

