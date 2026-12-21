import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '04258a5316f25df48ab675800251de0d': {
                        table: 'sn_aia_usecase'
                        id: '04258a5316f25df48ab675800251de0d'
                    }
                    '1bc75cdec9465331b0a9d6c7727eed65': {
                        table: 'sys_script_include'
                        id: '1bc75cdec9465331b0a9d6c7727eed65'
                    }
                    '7df235496d175c7ab526ac878b07ae41': {
                        table: 'sn_aia_agent'
                        id: '7df235496d175c7ab526ac878b07ae41'
                    }
                    'assistant-access': {
                        table: 'sys_security_acl'
                        id: '1d10d8297b284407b309ce5e7a2f6ebc'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '437a0c36167b4f6d86b9be834ce39ea0'
                    }
                    decide: {
                        table: 'sys_ws_operation'
                        id: '26d8ec1e02de42dc9a4ea6f039d26411'
                    }
                    'decision-api': {
                        table: 'sys_ws_definition'
                        id: 'cb87dec2000c48f4942c7bc1b2e197fb'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: '59d9a1a6ebf64e1ba7acd322e201a1d3'
                    }
                    engine: {
                        table: 'sys_script_include'
                        id: '966ec135549e4c60a64ad7d4dba3ca32'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '33df707f8e524d7b8802da8205a79b6b'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: 'f2d9654b7f944a5b806c875db4e4cde3'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'c57bc9c8bbcf4824b296e4f795385c89'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: 'd616fe62a0dd49c1aa24f9a15b1657c3'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '41b49613ab9b45239b40c5a140d85f7d'
                    }
                    lookup: {
                        table: 'sys_ws_operation'
                        id: '3cb23060e73b4ac197439d962f13c020'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '1787043aae0a426b8f018f4e82c6be81'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: '0d0c13b14d6f4a00b56a99c19b477391'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: '7836237017c54fa6ba1575fc7493a4db'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'cb4ca569755146f096ffada4417e7215'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'd0e6de627660403bb9bc05d4a636cc84'
                    }
                    'page-access': {
                        table: 'sys_security_acl'
                        id: '53cb2e2a62a146f4b6a4fc54025d8823'
                    }
                    protocol: {
                        table: 'sys_ws_operation'
                        id: 'a741ad3de99f45b1ad7734e52e12c95d'
                    }
                    'review-create': {
                        table: 'sys_security_acl'
                        id: '37f035caecda4a7fbd772225b2985376'
                    }
                    'review-delete': {
                        table: 'sys_security_acl'
                        id: '69cfc4fbca4c4b9cad87994761855822'
                    }
                    'review-read': {
                        table: 'sys_security_acl'
                        id: '38eb84ff35624f7682fd5fa65c58d7e1'
                    }
                    'review-write': {
                        table: 'sys_security_acl'
                        id: 'c749a0589d79466a8d09af454e467256'
                    }
                    'run-create': {
                        table: 'sys_security_acl'
                        id: 'bfaa7456460e4a2cb193b669da2cc5ef'
                    }
                    'run-delete': {
                        table: 'sys_security_acl'
                        id: 'ed1a2b20b03b46a3bc0ab56944afef5e'
                    }
                    'run-read': {
                        table: 'sys_security_acl'
                        id: '8a0f93b32eee464eac3433c3f70f457e'
                    }
                    'run-write': {
                        table: 'sys_security_acl'
                        id: '66e8a3488bd142529dd4273946c8cdb6'
                    }
                    scorecard: {
                        table: 'sys_script_include'
                        id: '8978f7fa34f3427e975aebb955d5fb44'
                    }
                    src_server_agent_server_js: {
                        table: 'sys_module'
                        id: 'aae3883eee68457885ac4b0d42023cbe'
                    }
                    src_server_DecisionLookup_server_js: {
                        table: 'sys_module'
                        id: '22fa81f3e1254d4da5651ec77db1aff2'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '6a72d646764f475e9775191c85eba0c1'
                    }
                    src_server_engine_server_js: {
                        table: 'sys_module'
                        id: '08de588c0a34437a8e4d47c31252ac4c'
                    }
                    src_server_lookup_server_js: {
                        table: 'sys_module'
                        id: '47a684e2d1be479b9ffdb5c9ba084dbd'
                    }
                    src_server_mcp_server_js: {
                        table: 'sys_module'
                        id: '89b026c4f0e54f5fad958b02288661fc'
                    }
                    src_server_run_server_js: {
                        table: 'sys_module'
                        id: 'ef89e9dac92f4476b84cd5c6190e2f09'
                    }
                    src_server_scorecard_server_js: {
                        table: 'sys_module'
                        id: '2219ec329d404102a9970a571c7402a3'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: '7165c95d03ac4592ae1fbdb46316275e'
                    }
                    'workflow-access': {
                        table: 'sys_security_acl'
                        id: 'aab8a8962af34236bb8f903ddc4761a5'
                    }
                }
                composite: [
                    {
                        table: 'ua_table_licensing_config'
                        id: '0254930d1cb248479da6724c6943f068'
                        key: {
                            name: 'x_snc_lp_voice_review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '04b354e72c624f0f83cdace3b6dc835b'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'owner_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '05f3f13089264cde84c62624624dcf38'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '0eb3227b46cf44148c15af5f8d7cd054'
                        key: {
                            name: 'x_snc_lp_voice/vendor-react-dom--37d902c4.js.map'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '173eed2eea1f4cb984e652b316598748'
                        key: {
                            name: 'x_snc_lp_voice/main'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '18275d90aa174f1c9614d71bd7dc91cb'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '1a735bf30f54418eac43d033b2b20cb1'
                        key: {
                            name: 'x_snc_lp_voice_evaluate'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1e728933a3a345788f80fe77f5288ce0'
                        key: {
                            name: 'x_snc_lp_voice_request'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '2a44749851d9479c94a975d1ea19d8f6'
                        key: {
                            target_id: '04258a5316f25df48ab675800251de0d'
                            version_name: 'Read-only analysis'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b12aa44140445f5a1ccfb579a9c0f83'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2f1b0b52099946b5836dc9f63b3f5a1a'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '315d1f87ebef4dfb978f576632eac610'
                        key: {
                            name: 'x_snc_lp_voice_workbench.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '37423cd4e80b424db275c6b7f4a54f49'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '384c475d1a104c24af0bb5caaa629d19'
                        key: {
                            name: 'x_snc_lp_voice_review'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3d3333aff81740e6a60c10f327acc7bb'
                        key: {
                            sys_security_acl: '53cb2e2a62a146f4b6a4fc54025d8823'
                            sys_user_role: {
                                id: 'd43d9e11d89a418b8625f97cf01afa05'
                                key: {
                                    name: 'x_snc_lp_voice.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '4034445c6b6c4b2eb27121695316f86f'
                        key: {
                            application_file: 'b0b538fa3f354beeb609ecdb1f84e0ac'
                            source_artifact: '315d1f87ebef4dfb978f576632eac610'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4ac5278dd18b4d3c98fe1c12774a6aba'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4d5953c02f9f43f88da43f8cd4ba88c2'
                        key: {
                            name: 'x_snc_lp_voice_run'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5acb13ae64444f9287c8353525505374'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'owner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '6260db93897640d88e227876ae6539ea'
                        key: {
                            agent: '7df235496d175c7ab526ac878b07ae41'
                            team: {
                                id: 'db7da2bb69bf456b8bbb39e4c055ee6c'
                                key: {
                                    name: 'Voice AI Assurance Reviewers'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '63258aee6b304f99be716cee481f128f'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '66a2ec5ba155400eb21027983ba38d75'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'key_id'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: '6aa2264c0b39443596cd57abdab7d655'
                        key: {
                            rest_message: '33df707f8e524d7b8802da8205a79b6b'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70c30cd339b4469f81c16b96a9a6b61b'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7390f92d13a04324b5a814209a501e67'
                        key: {
                            sys_security_acl: '7165c95d03ac4592ae1fbdb46316275e'
                            sys_user_role: {
                                id: 'd43d9e11d89a418b8625f97cf01afa05'
                                key: {
                                    name: 'x_snc_lp_voice.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '78d82e7231964daf9dac09af70c74784'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7a2d6e11b5d749f4a0c4274159b2887f'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'snapshot'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '7ba8dd5792fd4fd08801a6c0c74f2e06'
                        key: {
                            application_file: '173eed2eea1f4cb984e652b316598748'
                            source_artifact: '315d1f87ebef4dfb978f576632eac610'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '864d14125a4d472aac53d1213e95568f'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '8d3941fd6bd5438aabbfd71528a8111b'
                        key: {
                            agent: '04258a5316f25df48ab675800251de0d'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '8eba23efdd024ffea55db800d8d01d8d'
                        key: {
                            name: 'x_snc_lp_voice_run'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '92f466970d0949a2babb5643ac73d81f'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'reviewer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '997552e1277048d897fb70c15e121200'
                        key: {
                            usecase_configuration: '04258a5316f25df48ab675800251de0d'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '9a1ff98b0c69445bb14559e841fa645f'
                        key: {
                            endpoint: 'x_snc_lp_voice_workbench.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9b12dc8dfe604a6cb208dca40d0915ab'
                        key: {
                            sys_security_acl: 'aab8a8962af34236bb8f903ddc4761a5'
                            sys_user_role: {
                                id: 'd43d9e11d89a418b8625f97cf01afa05'
                                key: {
                                    name: 'x_snc_lp_voice.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'a629e3270bed4625ac5b14cfd4a29357'
                        key: {
                            agent: '7df235496d175c7ab526ac878b07ae41'
                            tool: '1a735bf30f54418eac43d033b2b20cb1'
                            name: 'x_snc_lp_voice_evaluate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a83c5e36ef23414a9793de6d65d793b8'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'verdict'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'acccee938d3d41458cfc0e11b733ad17'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: 'ae8bc2d8e6694919ad7824d34f4ff683'
                        key: {
                            agent: '7df235496d175c7ab526ac878b07ae41'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b084cdbe5f8245dd956dd7835efbd788'
                        key: {
                            application_file: '9a1ff98b0c69445bb14559e841fa645f'
                            source_artifact: '315d1f87ebef4dfb978f576632eac610'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b0b538fa3f354beeb609ecdb1f84e0ac'
                        key: {
                            name: 'x_snc_lp_voice/vendor-react-dom--37d902c4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b4488f718f3c4442922a6edf290001e2'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c54dba8b618d4428b7c99fa0bb5bb9b1'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'result_json'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'c661af8af8df44728e41190229d242ea'
                        key: {
                            agent: '7df235496d175c7ab526ac878b07ae41'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c6ee2034e1a14bc9b11e9eab213ae403'
                        key: {
                            sys_security_acl: 'c57bc9c8bbcf4824b296e4f795385c89'
                            sys_user_role: {
                                id: 'd42ef2e4bbc14aab8c37be4355b75e36'
                                key: {
                                    name: 'x_snc_lp_voice.reviewer'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c8d912d7547848229608f10dfd2e93ee'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ce647bcb8f5f46d0be54be2fb3baeb1e'
                        key: {
                            application_file: 'e6490b5480004f458305e839e77b6df3'
                            source_artifact: '315d1f87ebef4dfb978f576632eac610'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'd079461243e349719f09d4066841b34d'
                        key: {
                            target_id: '7df235496d175c7ab526ac878b07ae41'
                            version_name: 'Evidence policy'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd10d99ae77e6489c925669db20abc821'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd2575d76ef34407aa988ce27daedd9a7'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'result_json'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd3d604e3aaf643f2be28b7fc08192ea0'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'd42ef2e4bbc14aab8c37be4355b75e36'
                        key: {
                            name: 'x_snc_lp_voice.reviewer'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'd43d9e11d89a418b8625f97cf01afa05'
                        key: {
                            name: 'x_snc_lp_voice.requester'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5abae433c76406ab9a9e731b1c373cd'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd9c12a8d67274cdd83e3d88e5a85f602'
                        key: {
                            name: 'x_snc_lp_voice_request'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'db7da2bb69bf456b8bbb39e4c055ee6c'
                        key: {
                            name: 'Voice AI Assurance Reviewers'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dc38a3645c6e478a9d13bd0b9b25e431'
                        key: {
                            sys_security_acl: '1d10d8297b284407b309ce5e7a2f6ebc'
                            sys_user_role: {
                                id: 'd43d9e11d89a418b8625f97cf01afa05'
                                key: {
                                    name: 'x_snc_lp_voice.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e24c714b304f4c13a0de927af98cb60a'
                        key: {
                            name: 'x_snc_lp_voice_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e5a9f9ca14c240aa8798bb18433718d8'
                        key: {
                            sys_security_acl: 'cb4ca569755146f096ffada4417e7215'
                            sys_user_role: {
                                id: 'd43d9e11d89a418b8625f97cf01afa05'
                                key: {
                                    name: 'x_snc_lp_voice.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e6490b5480004f458305e839e77b6df3'
                        key: {
                            name: 'x_snc_lp_voice/main.js.map'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e93ea748636145b0bd41516d41c44bfc'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'reviewer_id'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'e9bd818bae184a3fb285752919cc4eee'
                        key: {
                            application_file: '0eb3227b46cf44148c15af5f8d7cd054'
                            source_artifact: '315d1f87ebef4dfb978f576632eac610'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f680c65a260c456d9448d44e8e29c39b'
                        key: {
                            name: 'x_snc_lp_voice_run'
                            element: 'key_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f999c78323f2489bb8ab351c28440bd7'
                        key: {
                            name: 'x_snc_lp_voice_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fa804f7249f64a8b87590e5ab150a596'
                        key: {
                            sys_security_acl: 'c57bc9c8bbcf4824b296e4f795385c89'
                            sys_user_role: {
                                id: 'd43d9e11d89a418b8625f97cf01afa05'
                                key: {
                                    name: 'x_snc_lp_voice.requester'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
