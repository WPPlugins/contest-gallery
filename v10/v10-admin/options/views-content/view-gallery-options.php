<?php

echo <<<HEREDOC

<div class='cg_view_container'>

HEREDOC;


echo <<<HEREDOC
        <div class='cg_view_options_row cg_margin_bottom_30' id="cgEditGalleryNameRow">
            <div class='cg_view_option cg_view_option_full_width '>
                <div class='cg_view_option_title'>
                    <p>Gallery name</p>
                </div>
                <div class='cg_view_option_input'>
                    <input type="text" placeholder="Your gallery name" class="cg-long-input" id="GalleryName" name="GalleryName" maxlength="100" value="$GalleryName1">
                </div>
            </div>
        </div>
    <div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Contest start options for voting and uploading</p>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_border_right_none $cgProFalse' id="ContestStartContainer">
                    <div class='cg_view_option_title'>
                        <p>Activate contest start time<br/><span class="cg_view_option_title_note">To rate and upload files will be not possible before contest starts.</span></p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                        <input type="checkbox" name="ContestStart" id="ContestStart"  $ContestStart  >
                    </div>
                </div>
                <div class='cg_view_option cg_view_option_two_third_width $cgProFalse' id="cg_datepicker_start_container">
                    <div class='cg_view_option_title'>
                        <p>
                                Select start day and time of contest (Unix time)<br/><span class="cg_view_option_title_note"><b>Unix time</b> is most reliable way that contest ends as configured.
                                <br>You select Unix time (UTC+0) here. <br> 
                                Current Unix time is: $dateCurrent<br>
                                Current time based on your WordPress Timezone settings: $dateCurrentWpConf<br>
                                To refresh current times above reload this window.</span>
                                </p>
                    </div>
                    <div class='cg_view_option_select'>
                        <div id='cg_datepicker_table'>
                        <input type="text" autocomplete="off" id="cg_datepicker_start"  name="ContestStartTime" value="$ContestStartTime" >
                        <input type="hidden" id="cg_datepicker_start_value_to_set" value="$ContestStartTime" >
                        <input type="number" id="cg_date_hours_contest_start" class="cg_date_hours" name="ContestStartTimeHours" placeholder="00" 
                               min="-1" max="25" value="$ContestStartTimeHours" > : 
                        <input type="number" id="cg_date_mins_contest_start" class="cg_date_mins" name="ContestStartTimeMins" placeholder="00" 
                               min="-1" max="60" value="$ContestStartTimeMins" >
                        </div>
                    </div>
                   <div class='cg_view_option_title'>
                        <p>
                            <span class="cg_view_option_title_note"><b>Manually start recommendation:</b><br><b>cg_gallery_no_voting</b> shortcode can simply be used to display gallery without voting and then replaced with <b>cg_gallery</b> when contest should start.
                            </span>
                        </p>
                    </div>
                </div>
            </div>
    </div>

    <div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Contest end options for voting and uploading</p>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_100_percent $cgProFalse' id="ContestEndInstantContainer">
                    <div class='cg_view_option_title'>
                        <p>End contest immediately</p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                        <input type="checkbox" name="ContestEndInstant" id="ContestEndInstant"   $ContestEndInstant  > 
                    </div>
                </div>
            </div>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_border_top_right_none $cgProFalse' id="ContestEndContainer">
                    <div class='cg_view_option_title'>
                        <p>Activate contest end time<br/><span class="cg_view_option_title_note">To rate and upload files will be not possible when contest ends.</span></p>
                    </div>
                    <div class='cg_view_option_checkbox'>
                        <input type="checkbox" name="ContestEnd" id="ContestEnd"   $ContestEnd  >
                    </div>
                </div>
                <div class='cg_view_option cg_view_option_two_third_width cg_border_top_none $cgProFalse' id="cg_datepicker_container">
                    <div class='cg_view_option_title'>
                        <p>Select last day and time of contest (Unix time)<br/><span class="cg_view_option_title_note">You select Unix time (UTC+0) here. <br><b>Unix time</b> is most reliable way that contest ends as configured.<br>Current Unix time is: $dateCurrent<br>
                                Current time based on your WordPress Timezone settings: $dateCurrentWpConf<br>
                                To refresh current times above reload this window.</span></p>
                    </div>
                    <div class='cg_view_option_select'>
<input type="text" autocomplete="off" id="cg_datepicker"  name="ContestEndTime" value="$ContestEndTime" >
<input type="hidden" id="cg_datepicker_value_to_set" value="$ContestEndTime" >
<input type="number" id="cg_date_hours_contest_end" class="cg_date_hours" name="ContestEndTimeHours" placeholder="00" 
                               min="-1" max="25" value="$ContestEndTimeHours" > : 
<input type="number" id="cg_date_mins_contest_end" class="cg_date_mins" name="ContestEndTimeMins" placeholder="00" 
                               min="-1" max="60" value="$ContestEndTimeMins" >
                        </div>
                    <div class='cg_view_option_title'>
                        <p>
                            <span class="cg_view_option_title_note"><b>Manually end  recommendation:</b><br>
                                <b>cg_gallery</b> shortcode can simply be used and then replaced with <b>cg_gallery_no_voting</b> when you decide that contest ends. In gallery upload form can be activated deactivated when required or cg_users_upload shortcode can be added and then removed.
                            </span>
                        </p>
                    </div>
                    </div>
                </div>
     </div>
HEREDOC;

echo <<<HEREDOC
    <div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>General gallery view options for all views<br>
            </p>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_100_percent'>
                    <div class='cg_view_option_title'>
                        <p>Show constantly (without hovering)<br>vote, comments and file title in gallery view<br><span class="cg_view_option_title_note">You see it by hovering if not activated.<br>File title can be configured in "Edit upload form" >>> "Show as title in gallery view".<br>Can be configured <a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="ShowAlwaysContainer">here</a> now for each cg_gallery type of shortcode</span>
                        </p>
                    </div>
                </div>
            </div>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none $deprecatedGalleryHoverDisabledForever'>
                    <div class='cg_view_option_title'>
                        <p>Title position on gallery file image<br><span class="cg_view_option_title_note">If "Show as title in gallery view" in "Edit upload form" is activated </span></p>
                    </div>
                    <div class='cg_view_option_radio_multiple'>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Left
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="TitlePositionGallery" class="TitlePositionGallery cg_view_option_radio_multiple_input_field"  $selectedTitlePositionGalleryLeft  value="1">
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Center
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="TitlePositionGallery" class="TitlePositionGallery cg_view_option_radio_multiple_input_field" $selectedTitlePositionGalleryCenter  value="2">
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Right
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="TitlePositionGallery" class="TitlePositionGallery cg_view_option_radio_multiple_input_field"  $selectedTitlePositionGalleryRight  value="3">
                            </div>
                        </div>
                </div>
                $deprecatedGalleryHoverDivText
            </div>
        </div>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_100_percent cg_border_top_none $cgProFalse' >
                    <div class='cg_view_option_title'>
                        <p>Allow only registered users to see the gallery<br><span class="cg_view_option_title_note">User have to be registered and logged in to be able to see the gallery
                        <br>Can be configured <a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="RegUserGalleryOnlyContainer">here</a> now for each cg_gallery type of shortcode 
                        </span></p>
                    </div>
                </div>
            </div>
            
 </div>
HEREDOC;

echo <<<HEREDOC
    <div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Review comments and activate them manually</p>
        <div class='cg_view_options_row'>
            <div class='cg_view_option cg_view_option_100_percent $cgProFalse' id="ContestEndInstantContainer">
                <div class='cg_view_option_title'>
                    <p>Review comments<br><span class="cg_view_option_title_note">Comments does not appear immediately after commenting.<br>"Your comment will be reviewed" <a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="YourCommentWillBeReviewedRow">translation</a> is visible instead.<br> Comments can be then manually activated in backend images area and then getting visibile in frontend.</span></p>
                </div>
                <div class='cg_view_option_checkbox'>
                    <input type="checkbox" name="ReviewComm" id="ReviewComm"   $ReviewComm  > 
                </div>
            </div>
        </div>
   </div>
HEREDOC;

echo <<<HEREDOC
    <div class='cg_view_options_rows_container cg_go_to_target' data-cg-go-to-target="CommentNotificationArea">
        <p class='cg_view_options_rows_container_title'>Comment notification e-mail options
            <br><span class='cg_view_options_rows_container_title_note'><span class="cg_color_red">NOTE:</span> relating testing - e-mail where is send to should not contain $cgYourDomainName.<br>Many servers can not send to own domain.</span>
        </p>
HEREDOC;


if(strpos($mailExceptions,'User comment notification e-mail') !== false){
    echo "<div style=\"width:330px;margin: -8px auto 15px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_warning\" type=\"button\" value=\"There were mail exceptions for this mailing type\" style=\"width:330px;\"></a>
</div>";
}else{
    echo "<div style=\"width:280px;margin: -8px auto 15px;\"><a href=\"?page=".cg_get_version()."/index.php&amp;corrections_and_improvements=true&amp;option_id=$galeryNR\" class='cg_load_backend_link'><input class=\"cg_backend_button cg_backend_button_back cg_backend_button_success\" type=\"button\" value=\"No mail exceptions for this mailing type\" style=\"width:280px;\"></a>
</div>";
}

echo <<<HEREDOC
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_100_percent $cgProFalse" id="CommNoteActiveContainer">
                <div class="cg_view_option_title">
                    <p>Activate comment notification e-mail<br><span class="cg_view_option_title_note"><span class="cg_color_red">Pay attention!</span> It depends on your server provider how fast e-mails will be sent. So if there are many comments done, mails might be sent with delay.</span></p>
                </div>
                <div class="cg_view_option_checkbox">
                    <input type="checkbox" name="CommNoteActive" id="CommNoteActive" value="1" $CommNoteActive >
                </div>
            </div>
        </div>
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse" id="CommNoteAddressor">
                <div class="cg_view_option_title">
                    <p>Header (like your company name or something like that, not an e-mail)</p>
                </div>
                <div class="cg_view_option_input">
                    <input type="text" name="CommNoteAddressor" value="$CommNoteAddressor" maxlength="200" >
                </div>
            </div>
       </div>
       <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse' id="CommNoteAdminMail" >
                    <div class='cg_view_option_title'>
                        <p>Admin e-mail (To)<br><span class="cg_view_option_title_note">
                            <span class="cg_color_red">NOTE:</span> relating testing - e-mail where is send to should not contain $cgYourDomainName.<br>Many servers can not send to own domain.</span>
                            </span>
                        </p>
                    </div>
                    <div class='cg_view_option_input'>
                        <input type="text" name="CommNoteAdminMail" value="$CommNoteAdminMail"  maxlength="200" >
                    </div>
                </div>
        </div>
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse" id="CommNoteReply">
                <div class="cg_view_option_title">
                    <p>Reply e-mail (address From)<br><span class="cg_view_option_title_note">Should not be empty</span></p>
                </div>
                <div class="cg_view_option_input">
                    <input type="text" name="CommNoteReply" value="$CommNoteReply" maxlength="1000" >
                </div>
            </div>
       </div>
       <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse' id="CommNoteCC" >
                    <div class='cg_view_option_title'>
                        <p>CC e-mail<br><span class="cg_view_option_title_note">Should not be the same as "Reply e-mail"<br>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com</span>
                        </p>
                    </div>
                    <div class='cg_view_option_input'>
                        <input type="text" name="CommNoteCC" value="$CommNoteCC"  maxlength="200" >
                    </div>
                </div>
        </div>
        <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse' id="CommNoteBCC" >
                    <div class='cg_view_option_title'>
                        <p>BCC e-mail<br><span class="cg_view_option_title_note">Should not be the same as "Reply e-mail"<br>Sending to multiple recipients example (mail1@example.com; mail2@example.com; mail3@example.com</span>
                        </p>
                    </div>
                    <div class='cg_view_option_input'>
                        <input type="text" name="CommNoteBCC" value="$CommNoteBCC"  maxlength="200" >
                    </div>
                </div>
        </div>
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse" id="CommNoteSubject">
                <div class="cg_view_option_title">
                    <p>Subject</p>
                </div>
                <div class="cg_view_option_input">
                    <input type="text" name="CommNoteSubject" class="cg-long-input" value="$CommNoteSubject"  maxlength="1000">
                </div>
            </div>
       </div>
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse" id="wp-CommNoteContent-wrap-Container">
                <div class="cg_view_option_title cg_copyable">
                        <p>Mail content<br><span class="cg_view_option_title_note">Use <span style="font-weight:bold;">\$comment$</span> in the editor if you want to see the comment and link to comment backend and frontend.<br>
                        <span class="cg_color_red">Pay attention!</span> E-mail provider can not display all types of smileys (emojis) which might be added to a comment.<br>They might be shown as cryptic code or question marks in e-mail.</span></p>
                </div>
                <div class="cg_view_option_html">
                    <textarea class='cg-wp-editor-template' id='CommNoteContent'  name='CommNoteContent'>$CommNoteContent</textarea
                </div>
            </div>
       </div>
    </div>
    </div>
HEREDOC;


echo <<<HEREDOC
<div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Comment options<br>
            </p>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_100_percent' id="AllowCommentsContainer">
                    <div class='cg_view_option_title'>
                        <p>Allow comments<br><span class="cg_view_option_title_note">Can be configured 
<a class="cg_go_to_link cg_no_outline_and_shadow_on_focus" href="#" data-cg-go-to-link="AllowCommentsArea">here</a> now</span></p>
                    </div>
                </div>
            </div>
            <div class='cg_view_options_row'>
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none $deprecatedGalleryHoverDisabledForever' id="CommentPositionGalleryContainer">
                    <div class='cg_view_option_title'>
                        <p>Comments icon position on gallery file image</p>
                    </div>
                    <div class='cg_view_option_radio_multiple'>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Left
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="CommentPositionGallery" class="CommentPositionGallery cg_view_option_radio_multiple_input_field"  id="CommentPositionGalleryLeft" $selectedCommentPositionGalleryLeft  value="1" >
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Center
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="CommentPositionGallery" class="CommentPositionGallery cg_view_option_radio_multiple_input_field" id="CommentPositionGalleryCenter"   $selectedCommentPositionGalleryCenter  value="2"  >
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Right
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="CommentPositionGallery" class="CommentPositionGallery cg_view_option_radio_multiple_input_field" id="CommentPositionGalleryRight"   $selectedCommentPositionGalleryRight  value="3" >
                            </div>
                        </div>
                </div>
                $deprecatedGalleryHoverDivText
            </div>
        </div>
 </div>
HEREDOC;


