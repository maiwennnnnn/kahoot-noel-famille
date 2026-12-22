
create table family_rooms (
    id bigint generated always as identity primary key,
    room_code text unique not null,
    current_question integer default 0,
    started boolean default false,
    created_at timestamp with time zone default now()
);

create table family_players (
    id bigint generated always as identity primary key,
    room_id bigint references family_rooms(id) on delete cascade,
    player_name text not null,
    player_token text not null,
    joined_at timestamp with time zone default now(),
    unique(room_id, player_name)
);

create table family_votes (
    id bigint generated always as identity primary key,
    room_id bigint references family_rooms(id) on delete cascade,
    question_number integer not null,
    voter_id bigint references family_players(id) on delete cascade,
    choice text not null,
    created_at timestamp with time zone default now(),
    unique(room_id, question_number, voter_id)
);
