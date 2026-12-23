import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: '6851be35225f4e498babfb01693147d6'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '1cc975183e4d47a5817fabb9d973fe66'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '164d09f0d84d4ae7a6ea074557c22601'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '57d8bf72ead64bce89f886df6582fb45'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '174232af90cc4d33be110fb07375fc40'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'a477ff13204a493d8997c66fc8168880'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '50ca50f0e9bf4c90a18ae8e20c0e70ee'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '5a36607405aa4b0db617108ce22ee8be'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '90412f7d44c644ea9c1ccae297ee2820'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '9ff9da197b4140b5852830ae50d3bbfd'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '81bfab0c560f4c6bbbafdd292bbc06d8'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'ea8378e5d17a48feac9c3db6b5f02789'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '90b0fbb4ff614a57b2d01881b5c3dd2e'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '088541cac27a445081adf409762921fc'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '09e9972bc2894664b0194398bbabbf60'
                        key: {
                            name: 'x_snc_wf_voice_case'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '1bca3abbe07b4e0db3401271ec603238'
                        key: {
                            endpoint: 'x_snc_wf_voice_live.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '238ad350b54d41e79006f5457ff80480'
                        key: {
                            name: 'x_snc_wf_voice_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '23b6fbf5b6fe47c5ad5352d81a670395'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '3422f659ad8e435cb3ac16dea70718f0'
                        key: {
                            name: 'x_snc_wf_voice/bundle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '371cc29a16824028a6dfe08750ebcb14'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '376847e5865341288c2aa454877ea880'
                        key: {
                            name: 'x_snc_wf_voice_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3f7a33efbbdd4093bf42924975007c9a'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4a8557844c794d099ae79eaea4c1f152'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5fbec65d8b1b40a7a52e60bcc93d09a3'
                        key: {
                            name: 'x_snc_wf_voice.operator'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '61fa4601b76648aa8fdc2f3efc0ebee6'
                        key: {
                            name: 'x_snc_wf_voice/bundle.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '6e53eae4473b44b19a131b95c52666f8'
                        key: {
                            application_file: '61fa4601b76648aa8fdc2f3efc0ebee6'
                            source_artifact: '238ad350b54d41e79006f5457ff80480'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '839fc67a892147beba5e5553ddb42b33'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a19390ce482e40a7ad5ef9de223f3a69'
                        key: {
                            sys_security_acl: 'a477ff13204a493d8997c66fc8168880'
                            sys_user_role: {
                                id: '5fbec65d8b1b40a7a52e60bcc93d09a3'
                                key: {
                                    name: 'x_snc_wf_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a3675ba268804aac92fc9f906eb7eac8'
                        key: {
                            sys_security_acl: 'ea8378e5d17a48feac9c3db6b5f02789'
                            sys_user_role: {
                                id: '5fbec65d8b1b40a7a52e60bcc93d09a3'
                                key: {
                                    name: 'x_snc_wf_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b435c7ce55f240b483f37fe096d29917'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b8bde326d0284b4b838e113f2d14f175'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'cb6925995938449d874347ec20417a39'
                        key: {
                            application_file: '3422f659ad8e435cb3ac16dea70718f0'
                            source_artifact: '238ad350b54d41e79006f5457ff80480'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dc0662eca5704ae383adbc4982061d14'
                        key: {
                            sys_security_acl: '9ff9da197b4140b5852830ae50d3bbfd'
                            sys_user_role: {
                                id: '5fbec65d8b1b40a7a52e60bcc93d09a3'
                                key: {
                                    name: 'x_snc_wf_voice.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e78557d102ea4f7891a83df9225d4005'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f5d4208712e3482586f5bf541660d2d7'
                        key: {
                            name: 'x_snc_wf_voice_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fdc72407532040c5be36fc0a35c91c25'
                        key: {
                            application_file: '1bca3abbe07b4e0db3401271ec603238'
                            source_artifact: '238ad350b54d41e79006f5457ff80480'
                        }
                    },
                ]
            }
        }
    }
}
