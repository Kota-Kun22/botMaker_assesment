package com.example.backend.mapper;

import com.example.backend.dto.RegisterRequest;
import com.example.backend.entity.User;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {

    User toEntity(RegisterRequest registerRequest);

}
