import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '68400a05659e53b388186d0a6515f519': {
                        table: 'sn_aia_agent'
                        id: '68400a05659e53b388186d0a6515f519'
                    }
                    '8fd21c2941055200a6ba41bb7477f8ad': {
                        table: 'sn_aia_usecase'
                        id: '8fd21c2941055200a6ba41bb7477f8ad'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '5e463569917a460cb20464b9ba0c490b'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: '8fda217bf98e4e5b884334cfe5c7cc06'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'b710171537184a41aec79c95eb7f67de'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '70e8bba36faa4db38354bbfd3f7a418e'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '89e82eda18f74fe8bf77df2f021a0873'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '9b7eb3db79e440beaaa53c2de7c00f7f'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: '4f8f0006b26344789bfe4ce087428b37'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '74ffd9d03b704a23a30afb4a09e2e6c9'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'eae5578d01b14dd2a404fd1459ee843e'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '2a78f6e5bd044e2e82b4e53f53e504b2'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '238798b5b9914bdd8410a609b7257979'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '170e620cd0c44b6f8d774a1f466b37c8'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b85dde9119db46e7b5db7671074c3fb8'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '56aa8c6fa0eb4f9489f3d12e40f0b88e'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '1aefe4794dbc45c3927afa9f68be16cd'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '436f0767acc14bae8c62d26e997ac945'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'eb369b4f32614f8eacee6a4eec6487a1'
                    }
                }
                composite: [
                    {
                        table: 'sys_db_object'
                        id: '020a4c01b30b4c5cb334f28319b88caa'
                        key: {
                            name: 'x_snc_ai_voice_case'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '05378e10c01e4d94831b7294916000e8'
                        key: {
                            name: 'x_snc_ai_voice.operator'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '06a1e16907884ca9b2ae22e28cacf093'
                        key: {
                            agent: '68400a05659e53b388186d0a6515f519'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '06e8711843e6446a9ee507345a9e6c14'
                        key: {
                            sys_security_acl: '56aa8c6fa0eb4f9489f3d12e40f0b88e'
                            sys_user_role: {
                                id: '05378e10c01e4d94831b7294916000e8'
                                key: {
                                    name: 'x_snc_ai_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1017fdf0a1b14b47b49fdeb58701f313'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '1b22522aa1344cf793b2d17e0779faeb'
                        key: {
                            name: 'x_snc_ai_voice_brief'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '1ba0b636f1ec4d52ad591e7378b5ea5e'
                        key: {
                            agent: '68400a05659e53b388186d0a6515f519'
                            tool: '9144a48f1564445cb2295293463177fd'
                            name: 'x_snc_ai_voice_inspect'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '27507711c038485fb5b60c1e6c9c175d'
                        key: {
                            agent: '8fd21c2941055200a6ba41bb7477f8ad'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '29ef3f557a0d42f7affdef1bdbe3270c'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '3de12b910af644b892e292596aab3656'
                        key: {
                            agent: '68400a05659e53b388186d0a6515f519'
                            tool: '1b22522aa1344cf793b2d17e0779faeb'
                            name: 'x_snc_ai_voice_brief'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3ece23a4c5ca40baa9a4acd6f73cdcec'
                        key: {
                            sys_security_acl: '5e463569917a460cb20464b9ba0c490b'
                            sys_user_role: {
                                id: '05378e10c01e4d94831b7294916000e8'
                                key: {
                                    name: 'x_snc_ai_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '3ef7e4296f9e4e35a4ecd910f8993ab1'
                        key: {
                            agent: '68400a05659e53b388186d0a6515f519'
                            team: {
                                id: 'cb540dbf93384eb7b94d04538fb41614'
                                key: {
                                    name: 'Voice AI Assurance specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '4086c255d3ba42c9bfd4c40b434bf3bc'
                        key: {
                            target_id: '68400a05659e53b388186d0a6515f519'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '575f3b0c99bd4fedb7591ad1370168d5'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '5fce2549db1e4775ba812cb8ebd8fd04'
                        key: {
                            application_file: 'bb381382327049d887668eb56c600224'
                            source_artifact: '6a1669b1b2b24176a57e7590eaaec2df'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5fe7c76c2a1e4137a8e695cafeb5c107'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '6a1669b1b2b24176a57e7590eaaec2df'
                        key: {
                            name: 'x_snc_ai_voice_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '73d70052cdcd49f29b08936038385ac9'
                        key: {
                            sys_security_acl: '170e620cd0c44b6f8d774a1f466b37c8'
                            sys_user_role: {
                                id: '05378e10c01e4d94831b7294916000e8'
                                key: {
                                    name: 'x_snc_ai_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '7913f8f177244c27a35dacffd26ac204'
                        key: {
                            application_file: '998e8748772342de9439e34df968a225'
                            source_artifact: '6a1669b1b2b24176a57e7590eaaec2df'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: '81bfed206ea04148b7629fcbe1f17bfd'
                        key: {
                            usecase_configuration: '8fd21c2941055200a6ba41bb7477f8ad'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '86d87319bab94b8b90066ba1456342da'
                        key: {
                            target_id: '8fd21c2941055200a6ba41bb7477f8ad'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '8ec17a24c6654f9a81276a7e284cf939'
                        key: {
                            agent: '68400a05659e53b388186d0a6515f519'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '9144a48f1564445cb2295293463177fd'
                        key: {
                            name: 'x_snc_ai_voice_inspect'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '98d6cee2786044058bad31f1fde18768'
                        key: {
                            name: 'x_snc_ai_voice_case'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '998e8748772342de9439e34df968a225'
                        key: {
                            endpoint: 'x_snc_ai_voice_assist.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99a4adaf1aff48ef9c7e7bfa9662274b'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9b1c015d83dc40648c17a9710f38ee7c'
                        key: {
                            sys_security_acl: '4f8f0006b26344789bfe4ce087428b37'
                            sys_user_role: {
                                id: '05378e10c01e4d94831b7294916000e8'
                                key: {
                                    name: 'x_snc_ai_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a565a0a72b4a45aba98f3779f4d7f541'
                        key: {
                            name: 'x_snc_ai_voice/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b8e6fffef16f45edbc64749f854d93bc'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'bb381382327049d887668eb56c600224'
                        key: {
                            name: 'x_snc_ai_voice/bundle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bdef317d3b724ca4b0a0814dbbf2d832'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'beceaccc4f6240a7973197391ae353e9'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c01c0eb5c5dd4d56ba7aa08aa11a0852'
                        key: {
                            application_file: 'a565a0a72b4a45aba98f3779f4d7f541'
                            source_artifact: '6a1669b1b2b24176a57e7590eaaec2df'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: 'cb540dbf93384eb7b94d04538fb41614'
                        key: {
                            name: 'Voice AI Assurance specialists'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4b960b2496f49eebc333584007ac3cd'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e550a877249c4cd480f456497138a640'
                        key: {
                            sys_security_acl: '74ffd9d03b704a23a30afb4a09e2e6c9'
                            sys_user_role: {
                                id: '05378e10c01e4d94831b7294916000e8'
                                key: {
                                    name: 'x_snc_ai_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f9d91ef845ac47ce82dffe2e8b29fb46'
                        key: {
                            name: 'x_snc_ai_voice_case'
                            element: 'evidence'
                        }
                    },
                ]
            }
        }
    }
}
